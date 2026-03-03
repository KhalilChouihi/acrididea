import React, { useEffect, useMemo, useState } from 'react';
import MainLayout from '../components/MainLayout';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { apiRequest, authHeaders } from '../services/api';
import { useContainerMonitoring } from '../hooks/useContainerMonitoring';
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Label,
} from 'recharts';

const POLL_INTERVAL_MS = 5000;
const MAX_HISTORY_POINTS = 60;

const sensorMeta = {
    temperature: { label: 'Temperature', unit: 'degC', color: '#f97316' },
    humidity: { label: 'Humidity', unit: '%', color: '#3b82f6' },
    light_level: { label: 'Luminosity', unit: 'lux', color: '#eab308' },
};

function formatChartTime(isoDate) {
    const d = new Date(isoDate);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const Dashboard = () => {
    const { token } = useAuth();
    const { isDarkMode } = useTheme();
    const [containers, setContainers] = useState([]);
    const [selectedContainerId, setSelectedContainerId] = useState('');
    const [currentData, setCurrentData] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [sensorFilter, setSensorFilter] = useState('All');
    const [dateFilter, setDateFilter] = useState('');

    // Enable container monitoring for alerts
    useContainerMonitoring(true);

    // Theme-aware colors
    const textColor = isDarkMode ? '#ffffff' : '#1a1a1a';
    const labelColor = isDarkMode ? '#ffffff' : '#4a4a4a';
    const gridColor = isDarkMode ? 'rgba(100,100,100,0.3)' : 'rgba(100,100,100,0.2)';

    const loadContainers = async () => {
        if (!token) return;
        const data = await apiRequest('/containers', { headers: authHeaders(token) });
        setContainers(data);
        if (data.length > 0 && !selectedContainerId) {
            setSelectedContainerId(String(data[0].id));
        }
    };

    const loadInitialHistory = async (containerId) => {
        if (!token || !containerId) return;
        try {
            const histResponse = await apiRequest(`/containers/${containerId}/data/history?hours=24`, { headers: authHeaders(token) });
            if (histResponse.history && Array.isArray(histResponse.history)) {
                const formattedHistory = histResponse.history.map(h => ({
                    timestamp: h.timestamp,
                    time: formatChartTime(h.timestamp),
                    temperature: h.temperature,
                    humidity: h.humidity,
                    light_level: h.light_level,
                }));
                setHistory(formattedHistory);
            }
        } catch (err) {
            console.error('Failed to load historical data:', err);
        }
    };

    const loadContainerData = async (containerId) => {
        if (!token || !containerId) return;
        const data = await apiRequest(`/containers/${containerId}/data`, { headers: authHeaders(token) });

        const point = {
            timestamp: data.last_updated || new Date().toISOString(),
            time: formatChartTime(data.last_updated || new Date().toISOString()),
            temperature: data.temperature ?? null,
            humidity: data.humidity ?? null,
            light_level: data.light_level ?? null,
        };

        setCurrentData(data);

        // Append new data point to history (every 5s poll)
        setHistory(prev => {
            const next = [...prev, point];
            return next.slice(-MAX_HISTORY_POINTS);
        });
    };

    useEffect(() => {
        const run = async () => {
            setLoading(true);
            setError('');
            try {
                await loadContainers();
            } catch (err) {
                setError(err.message || 'Failed to load containers');
            } finally {
                setLoading(false);
            }
        };
        run();
    }, [token]);

    // Load initial 24h history when container changes
    useEffect(() => {
        if (!selectedContainerId || !token) return;
        setHistory([]);
        loadInitialHistory(selectedContainerId);
    }, [selectedContainerId, token]);

    // Poll for new data every 5 seconds
    useEffect(() => {
        if (!selectedContainerId || !token) return;

        let active = true;
        const fetchLoop = async () => {
            try {
                await loadContainerData(selectedContainerId);
            } catch (err) {
                if (active) {
                    setError(err.message || 'Failed to load sensor data');
                }
            }
        };

        fetchLoop();
        const timer = setInterval(fetchLoop, POLL_INTERVAL_MS);

        return () => {
            active = false;
            clearInterval(timer);
        };
    }, [selectedContainerId, token]);

    const kpis = useMemo(() => {
        if (!currentData) return [];
        return [
            {
                key: 'temperature',
                title: 'Temperature',
                value: currentData.temperature,
                suffix: 'degC',
                icon: 'thermostat',
            },
            {
                key: 'humidity',
                title: 'Humidity',
                value: currentData.humidity,
                suffix: '%',
                icon: 'humidity_percentage',
            },
            {
                key: 'light_level',
                title: 'Luminosity',
                value: currentData.light_level,
                suffix: 'lux',
                icon: 'light_mode',
            },
        ];
    }, [currentData]);

    const logs = useMemo(() => {
        return history
            .flatMap((row) =>
                Object.keys(sensorMeta).map((key) => ({
                    id: `${row.timestamp}-${key}`,
                    key: key,
                    timestamp: row.timestamp,
                    sensor: sensorMeta[key].label,
                    value: row[key],
                    unit: sensorMeta[key].unit,
                }))
            )
            .filter((log) => log.value !== null)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }, [history]);

    const filteredLogs = useMemo(() => {
        return logs.filter((log) => {
            const matchesSensor = sensorFilter === 'All' || log.sensor === sensorFilter;
            const matchesDate = !dateFilter || log.timestamp.startsWith(dateFilter);
            return matchesSensor && matchesDate;
        });
    }, [logs, sensorFilter, dateFilter]);

    return (
        <MainLayout title="Dashboard" subtitle="Shared Live Monitoring (Mobile + Web)">
            <div className="flex flex-col h-full min-h-0 overflow-y-auto custom-scrollbar p-6 gap-6 pb-24">
            <div className="glass-panel p-4 rounded-xl border border-white/5 flex items-center gap-4 flex-wrap">
                    <label htmlFor="container-select" style={{ color: labelColor }} className="text-xs uppercase tracking-wider font-semibold">
                        Container
                    </label>
                    <select
                        id="container-select"
                        className="bg-background-dark border border-white/10 rounded-lg px-3 py-2 text-sm text-white"
                        value={selectedContainerId}
                        onChange={(e) => {
                            setHistory([]);
                            setSelectedContainerId(e.target.value);
                        }}
                    >
                        {containers.length === 0 && <option value="">No container available</option>}
                        {containers.map((container) => (
                            <option key={container.id} value={String(container.id)}>
                                {container.name}
                            </option>
                        ))}
                    </select>
                    <span className="text-xs text-white/50">Auto-refresh every {POLL_INTERVAL_MS / 1000}s</span>
                </div>

                {loading && <div className="text-white/70">Loading dashboard...</div>}
                {error && <div className="text-red-400 text-sm">{error}</div>}

                {!loading && !error && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {kpis.map((kpi) => (
                                <div key={kpi.key} className="glass-panel p-5 rounded-xl border border-white/5">
                                    <div className="flex justify-between items-center">
                                        <p style={{ color: labelColor }} className="text-xs uppercase tracking-wider font-semibold">
                                            {kpi.title}
                                        </p>
                                        <span className="material-symbols-outlined text-primary">{kpi.icon}</span>
                                    </div>
                                    <h3 style={{ color: textColor }} className="text-3xl font-black mt-2">
                                        {kpi.value !== null && kpi.value !== undefined ? kpi.value.toFixed(1) : '--'}
                                        <span className="text-sm" style={{ color: isDarkMode ? '#ffffff99' : '#1a1a1a99' }}> {kpi.suffix}</span>
                                    </h3>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {Object.entries(sensorMeta).map(([key, meta]) => (
                                <div key={key} className="glass-panel p-6 rounded-xl border border-white/5 h-[320px]">
                                    <h3 style={{ color: labelColor }} className="text-sm font-bold mb-4 uppercase tracking-wider">{meta.label} History</h3>
                                    <ResponsiveContainer width="100%" height="90%">
                                        <LineChart data={history} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                                            <XAxis dataKey="time" stroke={labelColor} tick={{ fontSize: 10, fill: labelColor }}>
                                                <Label value="Time" offset={-2} position="insideBottom" fill={labelColor} fontSize={10} />
                                            </XAxis>
                                            <YAxis stroke={labelColor} tick={{ fontSize: 10, fill: labelColor }}>
                                                <Label value={`${meta.label} (${meta.unit})`} angle={-90} position="insideLeft" fill={labelColor} fontSize={10} />
                                            </YAxis>
                                            <Tooltip />
                                            <Line type="monotone" dataKey={key} stroke={meta.color} dot={false} strokeWidth={2} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            ))}
                        </div>

                        <div className="glass-panel p-6 rounded-xl border border-white/5">
                            <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
                                <h3 style={{ color: labelColor }} className="text-sm font-bold uppercase tracking-wider">Detailed Sensor Logs</h3>
                                <div className="flex gap-3 flex-wrap">
                                    <select
                                        className="bg-background-dark border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                                        value={sensorFilter}
                                        onChange={(e) => setSensorFilter(e.target.value)}
                                    >
                                        <option value="All">All Sensors</option>
                                        <option value="Temperature">Temperature</option>
                                        <option value="Humidity">Humidity</option>
                                        <option value="Luminosity">Luminosity</option>
                                    </select>
                                    <input
                                        type="date"
                                        className="bg-background-dark border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                                        value={dateFilter}
                                        onChange={(e) => setDateFilter(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="overflow-auto max-h-[420px] rounded-lg border border-white/10">
                                <table className="w-full text-sm">
                                    <thead style={{ backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }} className="sticky top-0">
                                        <tr>
                                            <th style={{ color: labelColor }} className="text-left p-3">Timestamp</th>
                                            <th style={{ color: labelColor }} className="text-left p-3">Sensor</th>
                                            <th style={{ color: labelColor }} className="text-left p-3">Value</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredLogs.map((log) => (
                                            <tr key={log.id} style={{ borderColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }} className="border-t">
                                                <td style={{ color: isDarkMode ? '#ffffff99' : '#1a1a1a99' }} className="p-3">{new Date(log.timestamp).toLocaleString()}</td>
                                                <td style={{ color: textColor }} className="p-3">{log.sensor}</td>
                                                <td style={{ color: '#3ce619' }} className="p-3 font-semibold">{log.value} {log.unit}</td>
                                            </tr>
                                        ))}
                                        {filteredLogs.length === 0 && (
                                            <tr>
                                                <td colSpan={3} style={{ color: isDarkMode ? '#ffffff99' : '#1a1a1a99' }} className="p-4 text-center">No logs for current filters.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </MainLayout>
    );
};

export default Dashboard;













