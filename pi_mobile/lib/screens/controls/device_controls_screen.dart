import 'dart:async';
import 'package:flutter/material.dart';
import '../../app_colors.dart';
import '../../services/auth_service.dart';
import '../../services/container_service.dart';

class DeviceControlsScreen extends StatefulWidget {
  const DeviceControlsScreen({super.key});

  @override
  State<DeviceControlsScreen> createState() => _DeviceControlsScreenState();
}

class _DeviceControlsScreenState extends State<DeviceControlsScreen> {
  // Manual Control States
  bool _ventilationActive = true;
  bool _humidifierActive = false;
  bool _heatingActive = true;
  bool _lightingActive = false;
  bool _mistSprayActive = false;

  // Threshold States
  double _tempThreshold = 28.0;
  double _humidityThreshold = 65.0;
  bool _isLoading = true;

  Map<String, dynamic>? _containerData;
  Timer? _pollTimer;
  Timer? _countdownTimer;

  // Per-control scheduling and stop rules
  int _ventDurationMin = 10;
  int _humidDurationMin = 10;
  int _heatDurationMin = 10;
  int _lightDurationMin = 10;
  int _mistDurationMin = 5;

  int _ventRemainingSec = 0;
  int _humidRemainingSec = 0;
  int _heatRemainingSec = 0;
  int _lightRemainingSec = 0;
  int _mistRemainingSec = 0;

  double _ventStopThreshold = 26.0;
  double _humidStopThreshold = 65.0;
  double _heatStopThreshold = 28.0;
  double _lightStopThreshold = 70.0;
  double _mistStopThreshold = 70.0;

  bool _ventStopOnThreshold = false;
  bool _humidStopOnThreshold = false;
  bool _heatStopOnThreshold = false;
  bool _lightStopOnThreshold = false;
  bool _mistStopOnThreshold = false;

  @override
  void initState() {
    super.initState();
    _loadContainerData();

    // Refresh live values from backend every 5 seconds.
    _pollTimer = Timer.periodic(const Duration(seconds: 5), (_) => _loadContainerData(silent: true));

    // Countdown tick and threshold checks every second.
    _countdownTimer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      _tickCountdowns();
      _applyThresholdStops();
    });
  }

  @override
  void dispose() {
    _pollTimer?.cancel();
    _countdownTimer?.cancel();
    super.dispose();
  }

  Future<void> _loadContainerData({bool silent = false}) async {
    final selectedContainer = ContainerService.selectedContainer.value;
    if (selectedContainer == null) {
      if (!mounted) return;
      setState(() => _isLoading = false);
      return;
    }

    try {
      final data = await AuthService.fetchContainerData(containerId: selectedContainer.id);
      if (!mounted) return;
      setState(() {
        // Always update container data for live values
        _containerData = data;

        // Only update control states from backend if they're not actively running locally
        // This prevents backend from turning off manually activated controls
        if (_ventRemainingSec == 0) {
          _ventilationActive = data['fan_status'] as bool? ?? _ventilationActive;
        }
        if (_humidRemainingSec == 0) {
          _humidifierActive = data['humidifier_status'] as bool? ?? _humidifierActive;
        }
        if (_heatRemainingSec == 0) {
          _heatingActive = data['heater_status'] as bool? ?? _heatingActive;
        }
        if (_lightRemainingSec == 0) {
          _lightingActive = data['light_status'] as bool? ?? _lightingActive;
        }

        _tempThreshold = (data['target_temperature'] as num?)?.toDouble() ?? _tempThreshold;
        _humidityThreshold = (data['target_humidity'] as num?)?.toDouble() ?? _humidityThreshold;
        _isLoading = false;
      });
    } catch (_) {
      if (!mounted) return;
      if (!silent) {
        setState(() => _isLoading = false);
      }
    }
  }

  Future<void> _saveContainerData({
    bool? fanStatus,
    bool? humidifierStatus,
    bool? heaterStatus,
    bool? lightStatus,
    double? targetTemperature,
    double? targetHumidity,
  }) async {
    final selectedContainer = ContainerService.selectedContainer.value;
    if (selectedContainer == null) return;

    try {
      await AuthService.updateContainerData(
        containerId: selectedContainer.id,
        fanStatus: fanStatus,
        humidifierStatus: humidifierStatus,
        heaterStatus: heaterStatus,
        lightStatus: lightStatus,
        targetTemperature: targetTemperature,
        targetHumidity: targetHumidity,
      );
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.toString())),
      );
    }
  }

  String _formatRemaining(int seconds) {
    final mm = (seconds ~/ 60).toString().padLeft(2, '0');
    final ss = (seconds % 60).toString().padLeft(2, '0');
    return '$mm:$ss';
  }

  double _getLiveValue(String key) {
    final temp = (_containerData?['temperature'] as num?)?.toDouble() ?? 0.0;
    final hum = (_containerData?['humidity'] as num?)?.toDouble() ?? 0.0;
    final light = (_containerData?['light_level'] as num?)?.toDouble() ?? 0.0;

    switch (key) {
      case 'vent':
      case 'heat':
        return temp;
      case 'humid':
      case 'mist':
        return hum;
      case 'light':
        return light;
      default:
        return 0.0;
    }
  }

  String _getUnit(String key) {
    switch (key) {
      case 'vent':
      case 'heat':
        return 'degC';
      case 'humid':
      case 'mist':
        return '%';
      case 'light':
        return '%';
      default:
        return '';
    }
  }

  bool _isThresholdReached(String key, double live, double threshold) {
    // Domain rule by actuator type.
    switch (key) {
      case 'vent':
        return live <= threshold; // ventilation stops when temperature cooled down.
      case 'heat':
      case 'humid':
      case 'mist':
      case 'light':
        return live >= threshold;
      default:
        return false;
    }
  }

  void _tickCountdowns() {
    setState(() {
      // Only tick down timers - never auto-stop on timer unless explicitly enabled
      if (_ventilationActive && _ventRemainingSec > 0 && !_ventStopOnThreshold) {
        _ventRemainingSec -= 1;
        if (_ventRemainingSec == 0) {
          _ventilationActive = false;
          _saveContainerData(fanStatus: false);
        }
      }
      if (_humidifierActive && _humidRemainingSec > 0 && !_humidStopOnThreshold) {
        _humidRemainingSec -= 1;
        if (_humidRemainingSec == 0) {
          _humidifierActive = false;
          _saveContainerData(humidifierStatus: false);
        }
      }
      if (_heatingActive && _heatRemainingSec > 0 && !_heatStopOnThreshold) {
        _heatRemainingSec -= 1;
        if (_heatRemainingSec == 0) {
          _heatingActive = false;
          _saveContainerData(heaterStatus: false);
        }
      }
      if (_lightingActive && _lightRemainingSec > 0 && !_lightStopOnThreshold) {
        _lightRemainingSec -= 1;
        if (_lightRemainingSec == 0) {
          _lightingActive = false;
          _saveContainerData(lightStatus: false);
        }
      }
      if (_mistSprayActive && _mistRemainingSec > 0 && !_mistStopOnThreshold) {
        _mistRemainingSec -= 1;
        if (_mistRemainingSec == 0) {
          _mistSprayActive = false;
        }
      }
    });
  }

  void _applyThresholdStops() {
    // Only apply threshold stops if Auto stop checkbox is enabled for each control
    final ventLive = _getLiveValue('vent');
    final humidLive = _getLiveValue('humid');
    final heatLive = _getLiveValue('heat');
    final lightLive = _getLiveValue('light');
    final mistLive = _getLiveValue('mist');

    if (_ventilationActive && _ventStopOnThreshold && _isThresholdReached('vent', ventLive, _ventStopThreshold)) {
      setState(() {
        _ventilationActive = false;
        _ventRemainingSec = 0;
      });
      _saveContainerData(fanStatus: false);
    }

    if (_humidifierActive && _humidStopOnThreshold && _isThresholdReached('humid', humidLive, _humidStopThreshold)) {
      setState(() {
        _humidifierActive = false;
        _humidRemainingSec = 0;
      });
      _saveContainerData(humidifierStatus: false);
    }

    if (_heatingActive && _heatStopOnThreshold && _isThresholdReached('heat', heatLive, _heatStopThreshold)) {
      setState(() {
        _heatingActive = false;
        _heatRemainingSec = 0;
      });
      _saveContainerData(heaterStatus: false);
    }

    if (_lightingActive && _lightStopOnThreshold && _isThresholdReached('light', lightLive, _lightStopThreshold)) {
      setState(() {
        _lightingActive = false;
        _lightRemainingSec = 0;
      });
      _saveContainerData(lightStatus: false);
    }

    if (_mistSprayActive && _mistStopOnThreshold && _isThresholdReached('mist', mistLive, _mistStopThreshold)) {
      setState(() {
        _mistSprayActive = false;
        _mistRemainingSec = 0;
      });
    }
  }

  void _toggleControl(String key, bool val) {
    setState(() {
      if (key == 'vent') {
        _ventilationActive = val;
        _ventRemainingSec = val ? _ventDurationMin * 60 : 0;
      } else if (key == 'humid') {
        _humidifierActive = val;
        _humidRemainingSec = val ? _humidDurationMin * 60 : 0;
      } else if (key == 'heat') {
        _heatingActive = val;
        _heatRemainingSec = val ? _heatDurationMin * 60 : 0;
      } else if (key == 'light') {
        _lightingActive = val;
        _lightRemainingSec = val ? _lightDurationMin * 60 : 0;
      } else if (key == 'mist') {
        _mistSprayActive = val;
        _mistRemainingSec = val ? _mistDurationMin * 60 : 0;
      }
    });

    if (key == 'vent') {
      _saveContainerData(fanStatus: val);
    } else if (key == 'humid') {
      _saveContainerData(humidifierStatus: val);
    } else if (key == 'heat') {
      _saveContainerData(heaterStatus: val);
    } else if (key == 'light') {
      _saveContainerData(lightStatus: val);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return Scaffold(
        body: Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              Colors.white,
              AppColors.mintBackground,
            ],
            stops: [0.0, 0.3],
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
            padding: EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildHeader(),
                SizedBox(height: 32),
                Text(
                  'Manual Controls',
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.bold,
                    color: Colors.black,
                  ),
                ),
                SizedBox(height: 16),

                _buildControlCard(
                  controlKey: 'vent',
                  title: 'Ventilation System',
                  status: _ventilationActive ? 'Running at 40%' : 'System paused',
                  icon: Icons.wind_power,
                  isActive: _ventilationActive,
                  activeColor: AppColors.success,
                  durationMin: _ventDurationMin,
                  onDurationChanged: (v) => setState(() => _ventDurationMin = v),
                  remainingSec: _ventRemainingSec,
                  threshold: _ventStopThreshold,
                  onThresholdChanged: (v) => setState(() => _ventStopThreshold = v),
                  stopOnThreshold: _ventStopOnThreshold,
                  onStopModeChanged: (v) => setState(() => _ventStopOnThreshold = v),
                  liveValue: _getLiveValue('vent'),
                  unit: _getUnit('vent'),
                  onChanged: (val) => _toggleControl('vent', val),
                ),
                SizedBox(height: 16),

                _buildControlCard(
                  controlKey: 'humid',
                  title: 'Humidifier',
                  status: _humidifierActive ? 'Regulating moisture' : 'Moisture regulation paused',
                  icon: Icons.water_drop,
                  isActive: _humidifierActive,
                  activeColor: AppColors.info,
                  durationMin: _humidDurationMin,
                  onDurationChanged: (v) => setState(() => _humidDurationMin = v),
                  remainingSec: _humidRemainingSec,
                  threshold: _humidStopThreshold,
                  onThresholdChanged: (v) => setState(() => _humidStopThreshold = v),
                  stopOnThreshold: _humidStopOnThreshold,
                  onStopModeChanged: (v) => setState(() => _humidStopOnThreshold = v),
                  liveValue: _getLiveValue('humid'),
                  unit: _getUnit('humid'),
                  onChanged: (val) => _toggleControl('humid', val),
                ),
                SizedBox(height: 16),

                _buildControlCard(
                  controlKey: 'heat',
                  title: 'Heating Element',
                  status: _heatingActive ? 'Targeting 28.5 degC' : 'Heating disabled',
                  icon: Icons.thermostat,
                  isActive: _heatingActive,
                  activeColor: AppColors.success,
                  durationMin: _heatDurationMin,
                  onDurationChanged: (v) => setState(() => _heatDurationMin = v),
                  remainingSec: _heatRemainingSec,
                  threshold: _heatStopThreshold,
                  onThresholdChanged: (v) => setState(() => _heatStopThreshold = v),
                  stopOnThreshold: _heatStopOnThreshold,
                  onStopModeChanged: (v) => setState(() => _heatStopOnThreshold = v),
                  liveValue: _getLiveValue('heat'),
                  unit: _getUnit('heat'),
                  onChanged: (val) => _toggleControl('heat', val),
                ),
                SizedBox(height: 16),

                _buildControlCard(
                  controlKey: 'light',
                  title: 'Lighting System',
                  status: _lightingActive ? 'Targeting 60%' : 'Lighting disabled',
                  icon: Icons.lightbulb_outline,
                  isActive: _lightingActive,
                  activeColor: AppColors.success,
                  durationMin: _lightDurationMin,
                  onDurationChanged: (v) => setState(() => _lightDurationMin = v),
                  remainingSec: _lightRemainingSec,
                  threshold: _lightStopThreshold,
                  onThresholdChanged: (v) => setState(() => _lightStopThreshold = v),
                  stopOnThreshold: _lightStopOnThreshold,
                  onStopModeChanged: (v) => setState(() => _lightStopOnThreshold = v),
                  liveValue: _getLiveValue('light'),
                  unit: _getUnit('light'),
                  onChanged: (val) => _toggleControl('light', val),
                ),
                SizedBox(height: 16),

                _buildControlCard(
                  controlKey: 'mist',
                  title: 'Mist Spray',
                  status: _mistSprayActive ? 'Spraying cycle active' : 'Spray disabled',
                  icon: Icons.cloud,
                  isActive: _mistSprayActive,
                  activeColor: AppColors.info,
                  durationMin: _mistDurationMin,
                  onDurationChanged: (v) => setState(() => _mistDurationMin = v),
                  remainingSec: _mistRemainingSec,
                  threshold: _mistStopThreshold,
                  onThresholdChanged: (v) => setState(() => _mistStopThreshold = v),
                  stopOnThreshold: _mistStopOnThreshold,
                  onStopModeChanged: (v) => setState(() => _mistStopOnThreshold = v),
                  liveValue: _getLiveValue('mist'),
                  unit: _getUnit('mist'),
                  onChanged: (val) => _toggleControl('mist', val),
                ),

                SizedBox(height: 32),
                Text(
                  'Sensor Thresholds',
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.bold,
                    color: Colors.black,
                  ),
                ),
                SizedBox(height: 16),

                _buildThresholdCard(
                  title: 'Temperature',
                  value: _tempThreshold,
                  unit: 'degC',
                  min: 15,
                  max: 35,
                  icon: Icons.thermostat_outlined,
                  iconColor: Color(0xFF009688),
                  iconBgColor: Color(0xFFE0F2F1),
                  sliderColor: Color(0xFF009688),
                  onChanged: (val) => setState(() => _tempThreshold = val),
                  onChangeEnd: (val) => _saveContainerData(targetTemperature: val),
                ),
                SizedBox(height: 16),

                _buildThresholdCard(
                  title: 'Humidity',
                  value: _humidityThreshold,
                  unit: '%',
                  min: 0,
                  max: 100,
                  icon: Icons.water_drop,
                  iconColor: Color(0xFF2962FF),
                  iconBgColor: Color(0xFFE3F2FD),
                  sliderColor: Color(0xFF448AFF),
                  onChanged: (val) => setState(() => _humidityThreshold = val),
                  onChangeEnd: (val) => _saveContainerData(targetHumidity: val),
                ),

                SizedBox(height: 100),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Device Controls',
              style: TextStyle(
                fontSize: 28,
                fontWeight: FontWeight.bold,
                color: Colors.black,
              ),
            ),
            SizedBox(height: 4),
            Row(
              children: [
                Text(
                  ContainerService.selectedContainer.value?.name ?? 'Container',
                  style: TextStyle(
                    fontSize: 14,
                    color: AppColors.textSecondary,
                  ),
                ),
                SizedBox(width: 8),
                Container(
                  width: 4,
                  height: 4,
                  decoration: BoxDecoration(
                    color: AppColors.textSecondary,
                    shape: BoxShape.circle,
                  ),
                ),
                SizedBox(width: 8),
                Text(
                  'All systems nominal',
                  style: TextStyle(
                    fontSize: 14,
                    color: AppColors.textSecondary,
                  ),
                ),
              ],
            ),
          ],
        ),
        Container(
          decoration: BoxDecoration(
            color: Colors.grey.shade200,
            shape: BoxShape.circle,
          ),
          child: IconButton(
            icon: Icon(Icons.settings, color: Colors.grey.shade700),
            onPressed: () {},
          ),
        ),
      ],
    );
  }

  Widget _buildControlCard({
    required String controlKey,
    required String title,
    required String status,
    required IconData icon,
    required bool isActive,
    required Color activeColor,
    required ValueChanged<bool> onChanged,
    required int durationMin,
    required ValueChanged<int> onDurationChanged,
    required int remainingSec,
    required double threshold,
    required ValueChanged<double> onThresholdChanged,
    required bool stopOnThreshold,
    required ValueChanged<bool> onStopModeChanged,
    required double liveValue,
    required String unit,
  }) {
    final bgColor = isActive ? Color(0xFFE8F5E9) : Colors.white;
    final borderColor = isActive ? Color(0xFFC8E6C9) : Colors.transparent;
    final iconColor = isActive ? Color(0xFF00C853) : Color(0xFF546E7A);
    final iconBgColor = isActive ? Colors.white : Color(0xFFECEFF1);
    final switchActiveColor = Color(0xFF00C853);

    final over = liveValue >= threshold;
    final arrowIcon = over ? Icons.arrow_upward : Icons.arrow_downward;
    final arrowColor = over ? Colors.red : Colors.blue;

    return AnimatedContainer(
      duration: Duration(milliseconds: 300),
      padding: EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: borderColor, width: 1.5),
        boxShadow: [
          if (!isActive)
            BoxShadow(
              color: Colors.black.withOpacity(0.05),
              blurRadius: 10,
              offset: Offset(0, 4),
            ),
        ],
      ),
      child: Column(
        children: [
          Row(
            children: [
              Container(
                padding: EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: iconBgColor,
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Icon(icon, color: iconColor, size: 28),
              ),
              SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title,
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        color: Colors.black,
                      ),
                    ),
                    SizedBox(height: 4),
                    Text(
                      status,
                      style: TextStyle(
                        fontSize: 13,
                        color: isActive ? Color(0xFF2E7D32) : AppColors.textSecondary,
                        fontWeight: isActive ? FontWeight.w500 : FontWeight.normal,
                      ),
                    ),
                  ],
                ),
              ),
              GestureDetector(
                onTap: () => onChanged(!isActive),
                child: AnimatedContainer(
                  duration: Duration(milliseconds: 300),
                  curve: Curves.easeInOut,
                  width: 60,
                  height: 34,
                  padding: EdgeInsets.all(4),
                  decoration: BoxDecoration(
                    color: isActive ? switchActiveColor : Color(0xFFCFD8DC),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Stack(
                    children: [
                      AnimatedAlign(
                        duration: Duration(milliseconds: 300),
                        curve: Curves.easeOutBack,
                        alignment: isActive ? Alignment.centerRight : Alignment.centerLeft,
                        child: Container(
                          width: 26,
                          height: 26,
                          decoration: BoxDecoration(
                            color: Colors.white,
                            shape: BoxShape.circle,
                            boxShadow: [
                              BoxShadow(
                                color: Colors.black.withOpacity(0.1),
                                blurRadius: 4,
                                offset: Offset(0, 2),
                              ),
                            ],
                          ),
                          child: Center(
                            child: AnimatedOpacity(
                              duration: Duration(milliseconds: 200),
                              opacity: isActive ? 1.0 : 0.0,
                              child: Icon(Icons.check, size: 16, color: switchActiveColor),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),

          if (isActive) ...[
            SizedBox(height: 14),
            Row(
              children: [
                Icon(Icons.timer_outlined, size: 16, color: AppColors.textSecondary),
                SizedBox(width: 6),
                Text(
                  'Timer: ${_formatRemaining(remainingSec)}',
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                    color: Colors.black87,
                  ),
                ),
              ],
            ),
            SizedBox(height: 8),
            Row(
              children: [
                Text(
                  'Live: ${liveValue.toStringAsFixed(1)} $unit',
                  style: TextStyle(fontSize: 12, color: Colors.black87),
                ),
                SizedBox(width: 12),
                Text(
                  'Threshold: ${threshold.toStringAsFixed(1)} $unit',
                  style: TextStyle(fontSize: 12, color: Colors.black54),
                ),
                SizedBox(width: 6),
                Icon(arrowIcon, size: 14, color: arrowColor),
                Text(
                  over ? 'OVER' : 'UNDER',
                  style: TextStyle(fontSize: 11, color: arrowColor, fontWeight: FontWeight.w700),
                ),
              ],
            ),
          ],

          SizedBox(height: 14),
            Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text('Duration', style: TextStyle(fontSize: 12, color: AppColors.textSecondary)),
                          Container(
                            padding: EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                            decoration: BoxDecoration(
                              color: activeColor.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Text(
                              '${durationMin}m',
                              style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: activeColor),
                            ),
                          ),
                        ],
                      ),
                      SizedBox(height: 4),
                      SliderTheme(
                        data: SliderThemeData(
                          trackHeight: 6,
                          activeTrackColor: activeColor,
                          inactiveTrackColor: Colors.grey.shade200,
                          thumbColor: activeColor,
                          thumbShape: RoundSliderThumbShape(enabledThumbRadius: 10, elevation: 2),
                          overlayShape: RoundSliderOverlayShape(overlayRadius: 18),
                          overlayColor: activeColor.withOpacity(0.2),
                          valueIndicatorShape: PaddleSliderValueIndicatorShape(),
                          valueIndicatorColor: activeColor,
                          valueIndicatorTextStyle: TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold),
                          showValueIndicator: ShowValueIndicator.always,
                        ),
                        child: Slider(
                          value: durationMin.toDouble(),
                          min: 1,
                          max: 60,
                          divisions: 59,
                          label: '${durationMin}min',
                          onChanged: (v) => onDurationChanged(v.round()),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            SizedBox(height: 10),
            Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text('Stop threshold', style: TextStyle(fontSize: 12, color: AppColors.textSecondary)),
                          Container(
                            padding: EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                            decoration: BoxDecoration(
                              color: activeColor.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Text(
                              '${threshold.toStringAsFixed(1)} $unit',
                              style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: activeColor),
                            ),
                          ),
                        ],
                      ),
                      SizedBox(height: 4),
                      SliderTheme(
                        data: SliderThemeData(
                          trackHeight: 6,
                          activeTrackColor: activeColor,
                          inactiveTrackColor: Colors.grey.shade200,
                          thumbColor: activeColor,
                          thumbShape: RoundSliderThumbShape(enabledThumbRadius: 10, elevation: 2),
                          overlayShape: RoundSliderOverlayShape(overlayRadius: 18),
                          overlayColor: activeColor.withOpacity(0.2),
                          valueIndicatorShape: PaddleSliderValueIndicatorShape(),
                          valueIndicatorColor: activeColor,
                          valueIndicatorTextStyle: TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold),
                          showValueIndicator: ShowValueIndicator.always,
                        ),
                        child: Slider(
                          value: threshold,
                          min: controlKey == 'light' ? 0 : (controlKey == 'humid' || controlKey == 'mist' ? 0 : 15),
                          max: controlKey == 'light' ? 100 : (controlKey == 'humid' || controlKey == 'mist' ? 100 : 40),
                          divisions: controlKey == 'light' ? 100 : (controlKey == 'humid' || controlKey == 'mist' ? 100 : 25),
                          label: '${threshold.toStringAsFixed(1)}$unit',
                          onChanged: onThresholdChanged,
                        ),
                      ),
                    ],
                  ),
                ),
                SizedBox(width: 12),
                Column(
                  children: [
                    Checkbox(
                      value: stopOnThreshold,
                      onChanged: (v) => onStopModeChanged(v ?? false),
                      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                      activeColor: activeColor,
                    ),
                    Text('Auto\nstop', style: TextStyle(fontSize: 10), textAlign: TextAlign.center),
                  ],
                ),
              ],
            ),
        ],
      ),
    );
  }

  Widget _buildThresholdCard({
    required String title,
    required double value,
    required String unit,
    required double min,
    required double max,
    required IconData icon,
    required Color iconColor,
    required Color iconBgColor,
    required Color sliderColor,
    required ValueChanged<double> onChanged,
    ValueChanged<double>? onChangeEnd,
  }) {
    return Container(
      padding: EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.05),
            blurRadius: 10,
            offset: Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Container(
                    padding: EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: iconBgColor,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Icon(icon, color: iconColor, size: 24),
                  ),
                  SizedBox(width: 16),
                  Text(
                    title,
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w500,
                      color: Colors.black87,
                    ),
                  ),
                ],
              ),
              Container(
                padding: EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: iconBgColor,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: iconColor.withOpacity(0.3), width: 1),
                ),
                child: Text(
                  '${value.toStringAsFixed(1)} $unit',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.bold,
                    color: iconColor,
                  ),
                ),
              ),
            ],
          ),
          SizedBox(height: 32),
          Stack(
            clipBehavior: Clip.none,
            children: [
              SliderTheme(
                data: SliderThemeData(
                  trackHeight: 8,
                  activeTrackColor: sliderColor,
                  inactiveTrackColor: Colors.grey.shade200,
                  thumbColor: Colors.white,
                  thumbShape: RoundSliderThumbShape(enabledThumbRadius: 14, elevation: 4),
                  overlayShape: RoundSliderOverlayShape(overlayRadius: 24),
                  overlayColor: sliderColor.withOpacity(0.1),
                ),
                child: Slider(
                  value: value,
                  min: min,
                  max: max,
                  onChanged: onChanged,
                  onChangeEnd: onChangeEnd,
                ),
              ),
              Positioned(
                left: _calculateThumbPosition(context, value, min, max) - 20,
                top: -30,
                child: Container(
                  padding: EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.black87,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    '${value.toStringAsFixed(1)}°',
                    style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 12),
                  ),
                ),
              ),
            ],
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12.0),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  '${min.toInt()}$unit',
                  style: TextStyle(color: AppColors.textSecondary, fontSize: 12),
                ),
                Text(
                  '${max.toInt()}$unit',
                  style: TextStyle(color: AppColors.textSecondary, fontSize: 12),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  double _calculateThumbPosition(BuildContext context, double value, double min, double max) {
    try {
      final box = context.findRenderObject() as RenderBox?;
      if (box != null) {
        final width = box.size.width - 48;
        final percent = (value - min) / (max - min);
        return width * percent;
      }
    } catch (_) {}
    return 100;
  }
}





