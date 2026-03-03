import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import { useTheme } from '../context/ThemeContext';

const Profile = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    // State for System Preferences
    const [compactMode, setCompactMode] = useState(false);
    const [auditoryAlerts, setAuditoryAlerts] = useState(true);
    const [refreshRate, setRefreshRate] = useState('Real-time (Low Latency)');

    // State for Automation Thresholds
    const [tempThreshold, setTempThreshold] = useState(30.5);
    const [humidityThreshold, setHumidityThreshold] = useState(45);
    const [co2Threshold, setCo2Threshold] = useState(800);

    return (
        <MainLayout title="Settings" subtitle="System Configuration & Profile">
            {/* 
                Main Content Container 
                - Removed 'overflow-hidden' from inner divs to allow full page scrolling if needed
                - Added 'overflow-y-auto' to the main content area
            */}
            <div className="flex flex-col h-full overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
                    <div className="flex flex-col xl:flex-row gap-8 max-w-7xl mx-auto">

                        {/* Left Column: Profile & Settings */}
                        <div className="flex-1 flex flex-col gap-6">
                            {/* User Profile Card */}
                            <div className="bg-surface-dark/50 p-6 rounded-xl border border-white/10 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative group overflow-visible">
                                {/* Changed overflow-hidden to overflow-visible to prevent clipping shadows/glows */}
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-xl"></div>
                                <div className="relative shrink-0">
                                    <img
                                        alt="Profile photo of Khalil Chouihi"
                                        className="size-24 rounded-full border-2 border-primary/20 shadow-[0_0_15px_rgba(60,230,25,0.2)]"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAajpuWivku-MIxYj9_OBcKIkJMxpcV_4W83uE3hivs8QSqUalabV6KToYUxKe5bHqIv9ISZubyZek4w3tQsnzF5eKflfbm2x8oAjfi0XvzCUEgUtHHx0CMp_VjtITNnKkvmUdObHJnQ6c5ih57xeoVqYj-sDwPumukdzjf_bHdWsQHkBHoqC-m2Y8uJXmDmBLbpbW1q2W7ehFR4bmPQ_vaPr94zqTSs4MeGu-VfrZX25I1h4JRTO7K73Ene3SmWhAPISEpznH6v5g"
                                    />
                                    <div className="absolute bottom-1 right-1 size-5 bg-background-dark rounded-full flex items-center justify-center border border-white/10">
                                        <div className="size-3 bg-primary rounded-full animate-pulse"></div>
                                    </div>
                                </div>
                                <div className="flex-1 w-full text-center sm:text-left">
                                    <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white tracking-wide">Khalil Chouihi</h2>
                                            <p className="text-sm text-primary font-mono mt-1">ID: OP-429-ALPHA</p>
                                        </div>
                                        <button className="text-xs uppercase font-bold text-white/40 hover:text-primary border border-white/10 hover:border-primary/50 px-3 py-1.5 rounded transition-all">Edit Profile</button>
                                    </div>
                                    <div className="mt-6 flex flex-wrap justify-center sm:justify-start gap-6">
                                        <div>
                                            <p className="text-[10px] text-white/40 uppercase font-bold">Role</p>
                                            <p className="text-sm text-white/80">Farmer</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-white/40 uppercase font-bold">Clearance</p>
                                            <p className="text-sm text-white/80">Level 4 (Full Access)</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-white/40 uppercase font-bold">Session</p>
                                            <p className="text-sm text-white/80">2h 14m</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* General Settings */}
                            <div className="bg-surface-dark/50 p-6 rounded-xl border border-white/10">
                                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-sm">tune</span>
                                    System Preferences
                                </h3>
                                <div className="space-y-6">
                                    {/* Setting Item 1: Compact Mode */}
                                    <div className="flex items-center justify-between group cursor-pointer" onClick={() => setCompactMode(!compactMode)}>
                                        <div>
                                            <p className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">Compact View Mode</p>
                                            <p className="text-xs text-white/40 mt-1">Reduce spacing in dashboard widgets for higher data density.</p>
                                        </div>
                                        <button
                                            className={`w-12 h-6 rounded-full relative p-1 transition-all duration-300 ${compactMode ? 'bg-primary shadow-[0_0_10px_rgba(60,230,25,0.3)]' : 'bg-white/10 hover:bg-white/20'}`}
                                        >
                                            <div className={`absolute top-1 size-4 bg-white rounded-full transition-all duration-300 ${compactMode ? 'right-1' : 'left-1 bg-white/40'}`}></div>
                                        </button>
                                    </div>

                                    {/* Setting Item 2: Auditory Alerts */}
                                    <div className="flex items-center justify-between group cursor-pointer" onClick={() => setAuditoryAlerts(!auditoryAlerts)}>
                                        <div>
                                            <p className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">Auditory Alerts</p>
                                            <p className="text-xs text-white/40 mt-1">Enable sound notifications for critical system events.</p>
                                        </div>
                                        <button
                                            className={`w-12 h-6 rounded-full relative p-1 transition-all duration-300 ${auditoryAlerts ? 'bg-primary shadow-[0_0_10px_rgba(60,230,25,0.3)]' : 'bg-white/10 hover:bg-white/20'}`}
                                        >
                                            <div className={`absolute top-1 size-4 bg-white rounded-full transition-all duration-300 ${auditoryAlerts ? 'right-1' : 'left-1 bg-white/40'}`}></div>
                                        </button>
                                    </div>

                                    {/* Setting Item 3 */}
                                    <div className="flex items-center justify-between group">
                                        <div>
                                            <p className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">Data Refresh Rate</p>
                                            <p className="text-xs text-white/40 mt-1">Frequency of sensor data updates from the mainframe.</p>
                                        </div>
                                        <select
                                            value={refreshRate}
                                            onChange={(e) => setRefreshRate(e.target.value)}
                                            className="bg-black/20 text-white/80 text-xs border border-white/10 rounded px-2 py-1 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary input-glow"
                                        >
                                            <option>Real-time (Low Latency)</option>
                                            <option>5 Seconds</option>
                                            <option>30 Seconds</option>
                                        </select>
                                    </div>

                                    {/* Setting Item 4: Theme Toggle */}
                                    <div className="flex items-center justify-between group cursor-pointer" onClick={toggleTheme}>
                                        <div>
                                            <p className="text-sm font-bold text-white/80 group-hover:text-white transition-colors">Theme Mode</p>
                                            <p className="text-xs text-white/40 mt-1">Switch between dark and light interface.</p>
                                        </div>
                                        <button
                                            className={`w-12 h-6 rounded-full relative p-1 transition-all duration-300 ${isDarkMode ? 'bg-primary shadow-[0_0_10px_rgba(60,230,25,0.3)]' : 'bg-amber-500 shadow-[0_0_10px_rgba(255,193,7,0.3)]'}`}
                                        >
                                            <div className={`absolute top-1 size-4 rounded-full transition-all duration-300 flex items-center justify-center ${isDarkMode ? 'right-1 bg-white' : 'left-1 bg-white'}`}>
                                                <span className="material-symbols-outlined text-xs" style={{ fontSize: '12px', color: isDarkMode ? '#3ce619' : '#ffc107' }}>
                                                    {isDarkMode ? 'dark_mode' : 'light_mode'}
                                                </span>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Hardware Status */}
                            <div className="bg-surface-dark/50 p-6 rounded-xl border border-white/10">
                                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-amber-500 text-sm">memory</span>
                                    Hardware Diagnostics
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-black/20 p-4 rounded border border-white/5 flex items-center gap-4">
                                        <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20">
                                            <span className="material-symbols-outlined text-primary">router</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-white/80">Gateway Hub</p>
                                            <p className="text-[10px] text-primary font-mono uppercase tracking-widest">Online</p>
                                        </div>
                                    </div>
                                    <div className="bg-black/20 p-4 rounded border border-white/5 flex items-center gap-4">
                                        <div className="size-10 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/20">
                                            <span className="material-symbols-outlined text-amber-500">videocam</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-white/80">Camera Array</p>
                                            <p className="text-[10px] text-amber-500 font-mono uppercase tracking-widest">Rebooting...</p>
                                        </div>
                                    </div>
                                    <div className="bg-black/20 p-4 rounded border border-white/5 flex items-center gap-4">
                                        <div className="size-10 bg-cyan-400/10 rounded-full flex items-center justify-center border border-cyan-400/20">
                                            <span className="material-symbols-outlined text-cyan-400">thermostat</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-white/80">Env. Sensors</p>
                                            <p className="text-[10px] text-cyan-400 font-mono uppercase tracking-widest">Calibrated</p>
                                        </div>
                                    </div>
                                    <div className="bg-black/20 p-4 rounded border border-white/5 flex items-center gap-4">
                                        <div className="size-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                                            <span className="material-symbols-outlined text-white/40">dns</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-white/80">Backup Server</p>
                                            <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest">Standby</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Export & Thresholds */}
                        <div className="w-full xl:w-96 flex flex-col gap-6">
                            {/* Data Export Station */}
                            <div className="bg-surface-dark/50 p-6 rounded-xl border border-white/10">
                                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary text-sm">cloud_download</span>
                                    Data Export Station
                                </h3>
                                <p className="text-xs text-white/60 mb-6 leading-relaxed">Download archival data for compliance reporting. Select formats below.</p>

                                <div className="space-y-3 mb-6">
                                    <label className="flex items-center gap-3 p-3 bg-black/20 rounded border border-white/5 cursor-pointer hover:border-primary/30 transition-all">
                                        <input type="checkbox" className="accent-primary rounded bg-white/10 border-white/20" defaultChecked />
                                        <div className="flex-1">
                                            <p className="text-xs font-bold text-white">Full System Logs</p>
                                            <p className="text-[10px] text-white/40">Includes all sensor data & user actions.</p>
                                        </div>
                                        <span className="text-[10px] text-primary font-mono">.CSV</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 bg-black/20 rounded border border-white/5 cursor-pointer hover:border-primary/30 transition-all">
                                        <input type="checkbox" className="accent-primary rounded bg-white/10 border-white/20" />
                                        <div className="flex-1">
                                            <p className="text-xs font-bold text-white">Visual Records</p>
                                            <p className="text-[10px] text-white/40">Time-lapse imagery from last 24h.</p>
                                        </div>
                                        <span className="text-[10px] text-primary font-mono">.MP4</span>
                                    </label>
                                </div>

                                <button className="w-full py-3 bg-primary hover:bg-primary/90 text-background-dark font-bold uppercase tracking-widest text-xs rounded transition-all shadow-[0_0_15px_rgba(60,230,25,0.3)] hover:shadow-[0_0_20px_rgba(60,230,25,0.5)] flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined text-sm">download</span>
                                    Initiate Download
                                </button>
                            </div>

                            {/* Automation Thresholds */}
                            <div className="bg-surface-dark/50 p-6 rounded-xl border border-white/10 flex flex-col">
                                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-cyan-400 text-sm">tune</span>
                                    Automation Thresholds
                                </h3>
                                <div className="flex-1 space-y-6">
                                    {/* Item 1: Temperature */}
                                    <div>
                                        <div className="flex justify-between text-xs mb-2">
                                            <span className="text-white/60">Temperature Trigger</span>
                                            <span className="text-cyan-400 font-bold">{tempThreshold}°C</span>
                                        </div>
                                        <input
                                            type="range"
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                                            min="20"
                                            max="40"
                                            step="0.5"
                                            value={tempThreshold}
                                            onChange={(e) => setTempThreshold(e.target.value)}
                                        />
                                    </div>
                                    {/* Item 2: Humidity */}
                                    <div>
                                        <div className="flex justify-between text-xs mb-2">
                                            <span className="text-white/60">Humidity Floor</span>
                                            <span className="text-cyan-400 font-bold">{humidityThreshold}%</span>
                                        </div>
                                        <input
                                            type="range"
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                                            min="20"
                                            max="80"
                                            step="1"
                                            value={humidityThreshold}
                                            onChange={(e) => setHumidityThreshold(e.target.value)}
                                        />
                                    </div>
                                    {/* Item 3: CO2 */}
                                    <div>
                                        <div className="flex justify-between text-xs mb-2">
                                            <span className="text-white/60">CO2 Max Limit</span>
                                            <span className="text-amber-500 font-bold">{co2Threshold} PPM</span>
                                        </div>
                                        <input
                                            type="range"
                                            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-amber-500"
                                            min="400"
                                            max="1200"
                                            step="10"
                                            value={co2Threshold}
                                            onChange={(e) => setCo2Threshold(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="mt-6 pt-4 border-t border-white/10">
                                    <button
                                        className="w-full py-2 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white font-bold uppercase tracking-widest text-[10px] rounded transition-all border border-white/10"
                                        onClick={() => {
                                            setTempThreshold(30.5);
                                            setHumidityThreshold(45);
                                            setCo2Threshold(800);
                                        }}
                                    >
                                        Reset to Factory Defaults
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default Profile;
