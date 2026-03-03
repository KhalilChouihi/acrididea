import React, { useState } from 'react';
import MainLayout from '../components/MainLayout';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    BarChart,
    Bar,
    Legend
} from 'recharts';

const PredictiveIntelligence = () => {
    // MOCK DATA for Charts
    const forecastData = [
        { time: '08:00', actual: 24.2, predicted: 24.0, lowerBound: 23.5, upperBound: 24.5 },
        { time: '10:00', actual: 24.5, predicted: 24.3, lowerBound: 23.8, upperBound: 24.8 },
        { time: '12:00', actual: 25.1, predicted: 25.0, lowerBound: 24.5, upperBound: 25.5 },
        { time: '14:00', actual: 25.4, predicted: 25.2, lowerBound: 24.7, upperBound: 25.7 },
        { time: '16:00', actual: null, predicted: 24.8, lowerBound: 24.3, upperBound: 25.3 }, // Future
        { time: '18:00', actual: null, predicted: 24.5, lowerBound: 24.0, upperBound: 25.0 }, // Future
        { time: '20:00', actual: null, predicted: 24.1, lowerBound: 23.6, upperBound: 24.6 }, // Future
    ];

    const healthMetricsStart = [
        { subject: 'Metabolism', A: 120, fullMark: 150 },
        { subject: 'Activity', A: 98, fullMark: 150 },
        { subject: 'Growth Rate', A: 86, fullMark: 150 },
        { subject: 'Shell Density', A: 99, fullMark: 150 },
        { subject: 'Reproduction', A: 85, fullMark: 150 },
        { subject: 'Immunity', A: 65, fullMark: 150 },
    ];

    const yieldPrediction = [
        { time: '06:00', activity: 15, period: 'Night (Low)' },
        { time: '08:00', activity: 45, period: 'Early Morning' },
        { time: '10:00', activity: 78, period: 'Morning Peak' },
        { time: '12:00', activity: 92, period: 'Noon Peak' },
        { time: '14:00', activity: 88, period: 'Afternoon' },
        { time: '16:00', activity: 65, period: 'Late Afternoon' },
        { time: '18:00', activity: 35, period: 'Evening Decline' },
        { time: '20:00', activity: 20, period: 'Night' },
        { time: '22:00', activity: 10, period: 'Night (Low)' },
    ];

    return (
        <MainLayout title="Analytics" subtitle="AI-Driven Insights & Predictions">
            <div className="flex flex-col h-full overflow-y-auto custom-scrollbar p-6 gap-6 pb-24">

                {/* 1. TOP STATS ROW */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Harvest Readiness Card */}
                    <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden group">
                        <div className="flex justify-between items-start z-10 relative">
                            <div>
                                <h3 className="text-xs font-bold text-sage uppercase tracking-wider mb-1">Harvest Readiness</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-black text-amber-500 font-display">88%</span>
                                    <span className="text-xs text-amber-500 font-bold bg-amber-500/10 px-2 py-0.5 rounded">+4.2% (24h)</span>
                                </div>
                                <p className="text-xs text-white/50 mt-2">Predicted Date: <span className="text-white font-bold">Oct 24, 14:00</span></p>
                            </div>
                            <span className="material-symbols-outlined text-4xl text-amber-500/20">hourglass_top</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="mt-4 h-2 w-full bg-black/20 rounded-full overflow-hidden relative z-10">
                            <div className="h-full bg-amber-500 w-[88%] rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>
                        </div>
                        {/* Background Deco */}
                        <div className="absolute -bottom-6 -right-6 size-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all"></div>
                    </div>

                    {/* Health Index Card */}
                    <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden group">
                        <div className="flex justify-between items-start z-10 relative">
                            <div>
                                <h3 className="text-xs font-bold text-sage uppercase tracking-wider mb-1">Colony Health Index</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-black text-primary font-display">9.4</span>
                                    <span className="text-sm text-white/40 font-bold">/ 10.0</span>
                                </div>
                                <p className="text-xs text-white/50 mt-2">Status: <span className="text-primary font-bold">Optimal</span></p>
                            </div>
                            <span className="material-symbols-outlined text-4xl text-primary/20">ecg_heart</span>
                        </div>
                        {/* Mini Chart */}
                        <div className="mt-4 h-8 flex gap-1 items-end">
                            {[40, 60, 55, 70, 65, 80, 75, 90, 85, 95].map((h, i) => (
                                <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-primary/40 rounded-sm"></div>
                            ))}
                        </div>
                        <div className="absolute -bottom-6 -right-6 size-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all"></div>
                    </div>

                    {/* Risk Assessment Card */}
                    <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden group">
                        <div className="flex justify-between items-start z-10 relative">
                            <div>
                                <h3 className="text-xs font-bold text-sage uppercase tracking-wider mb-1">Pathogen Risk</h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-4xl font-black text-blue-400 font-display">Low</span>
                                    {/* <span className="text-xs text-blue-400 font-bold bg-blue-400/10 px-2 py-0.5 rounded">Stable</span> */}
                                </div>
                                <p className="text-xs text-white/50 mt-2">Probability: <span className="text-blue-400 font-bold">~1.2%</span></p>
                            </div>
                            <span className="material-symbols-outlined text-4xl text-blue-400/20">shield</span>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <span className="px-2 py-1 rounded bg-blue-400/10 border border-blue-400/20 text-[10px] text-blue-400 font-bold">Fungal: 0.8%</span>
                            <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-[10px] text-white/40 font-bold">Bacterial: 0.4%</span>
                        </div>
                        <div className="absolute -bottom-6 -right-6 size-32 bg-blue-400/10 rounded-full blur-3xl group-hover:bg-blue-400/20 transition-all"></div>
                    </div>
                </div>

                {/* 2. MAIN CHARTS GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full mb-6">

                    {/* Environmental Forecast Chart */}
                    <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col h-[400px]">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-cyan-400">query_stats</span>
                                Temperature Forecast (AI)
                            </h3>
                            <div className="flex gap-3 text-[10px] font-bold uppercase">
                                <span className="flex items-center gap-1 text-white/60"><span className="size-2 rounded-full bg-cyan-400"></span> Actual</span>
                                <span className="flex items-center gap-1 text-white/60"><span className="size-2 rounded-full bg-purple-500"></span> Predicted</span>
                            </div>
                        </div>
                        <div className="flex-1 w-full min-h-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={forecastData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2}/>
                                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,100,100,0.3)" vertical={false} />
                                    <XAxis
                                        dataKey="time"
                                        stroke="#555555"
                                        tick={{fontSize: 10, fill: '#555555'}}
                                        axisLine={false}
                                        tickLine={false}
                                        label={{ value: 'Time (Hour)', position: 'insideBottomRight', offset: -5, fontSize: 11, fontWeight: 'bold', fill: '#333333' }}
                                    />
                                    <YAxis
                                        stroke="#555555"
                                        tick={{fontSize: 10, fill: '#555555'}}
                                        axisLine={false}
                                        tickLine={false}
                                        domain={['dataMin - 1', 'dataMax + 1']}
                                        label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fontWeight: 'bold', fill: '#333333' } }}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'rgba(20, 33, 17, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        itemStyle={{ fontSize: '12px', color: '#fff' }}
                                    />
                                    {/* Prediction Range Area */}
                                    {/* Simplification: Just plotting lines for now visually */}
                                    <Area type="monotone" dataKey="predicted" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredicted)" />
                                    <Line type="monotone" dataKey="actual" stroke="#22d3ee" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* AI Insight Card */}
                    <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col h-[400px]">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="material-symbols-outlined text-primary text-2xl">psychology</span>
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider">AI Insights</h3>
                        </div>

                        <div className="flex-1 flex flex-col justify-between overflow-hidden">
                            {/* Main Content */}
                            <div className="space-y-4 overflow-y-auto pr-2">
                                {/* Environment Stability */}
                                <div>
                                    <p className="text-xs text-white/60 uppercase font-bold mb-1">Environment Stability</p>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black text-primary">94%</span>
                                        <span className="text-xs text-white/80"><span className="font-bold text-white">higher</span> than last week</span>
                                    </div>
                                    <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden mt-2">
                                        <div className="h-full bg-primary w-[94%] rounded-full shadow-[0_0_12px_rgba(60,230,25,0.8)]"></div>
                                    </div>
                                </div>

                                {/* Recommendation with Buttons */}
                                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Recommended</p>
                                    <p className="text-xs text-white mb-3 leading-relaxed">Slight increase in humidity by 2% for optimal molting conditions.</p>
                                    <div className="flex gap-2">
                                        <button className="flex-1 py-1.5 px-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-[10px] uppercase rounded transition-all">
                                            Details
                                        </button>
                                        <button className="flex-1 py-1.5 px-3 bg-primary hover:bg-primary/80 text-background-dark font-bold text-[10px] uppercase rounded transition-all shadow-lg">
                                            Apply
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Generate Report Button */}
                            <button className="w-full mt-3 py-2.5 bg-primary hover:bg-primary/80 text-background-dark font-bold text-xs uppercase rounded-lg transition-all tracking-wider shadow-lg flex items-center justify-center gap-2 shrink-0">
                                <span className="material-symbols-outlined text-base">description</span>
                                Generate Report
                            </button>
                        </div>
                    </div>

                    {/* Locust Activity Chart */}
                    <div className="glass-panel p-6 rounded-xl border border-white/5 flex flex-col h-[400px] col-span-1 lg:col-span-2">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">pets</span>
                                Daily Locust Activity Pattern
                            </h3>
                            <div className="flex gap-3 text-[10px] font-bold uppercase">
                                <span className="flex items-center gap-1 text-white/60"><span className="size-2 rounded-full bg-primary"></span> Activity Level (%)</span>
                                <span className="flex items-center gap-1 text-white/60 text-[9px] italic">Peak Activity: 10:00-16:00</span>
                            </div>
                        </div>
                        <div className="flex-1 w-full min-h-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={yieldPrediction} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3ce619" stopOpacity={0.4}/>
                                            <stop offset="95%" stopColor="#3ce619" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,100,100,0.3)" vertical={false} />
                                    <XAxis
                                        dataKey="time"
                                        stroke="#555555"
                                        tick={{fontSize: 10, fill: '#555555'}}
                                        axisLine={false}
                                        tickLine={false}
                                        label={{ value: 'Time of Day', position: 'insideBottomRight', offset: -5, fontSize: 11, fontWeight: 'bold', fill: '#333333' }}
                                    />
                                    <YAxis
                                        stroke="#555555"
                                        tick={{fontSize: 10, fill: '#555555'}}
                                        axisLine={false}
                                        tickLine={false}
                                        domain={[0, 100]}
                                        label={{ value: 'Activity Level (%)', angle: -90, position: 'insideLeft', style: { fontSize: 11, fontWeight: 'bold', fill: '#333333' } }}
                                    />
                                    <Tooltip
                                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                                        contentStyle={{ backgroundColor: 'rgba(20, 33, 17, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                        itemStyle={{ fontSize: '12px', color: '#fff' }}
                                        formatter={(value, name, props) => [
                                            `${value}% Activity`,
                                            `${props.payload.period}`
                                        ]}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="activity"
                                        stroke="#3ce619"
                                        strokeWidth={3}
                                        dot={{r: 4, fill: '#3ce619'}}
                                        activeDot={{r: 6, fill: '#3ce619'}}
                                        fillOpacity={1}
                                        fill="url(#colorActivity)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                </div>

                {/* 3. AI INSIGHTS FEED (Bottom) */}
                <div className="glass-panel p-6 rounded-xl border border-white/5 shrink-0">
                    <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
                        <span className="material-symbols-outlined text-primary animate-pulse">psychology</span>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider">AI Cognitive Recommendations</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors">
                            <span className="text-[10px] font-bold text-primary uppercase mb-2 block">Optimization</span>
                            <p className="text-xs text-white/80 leading-relaxed">
                                Increasing night-time temperature by <span className="font-bold text-white">0.5°C</span> could accelerate larval growth stage by 12 hours based on current metabolic rates.
                            </p>
                            <button className="mt-3 text-[10px] font-bold text-primary underline decoration-primary/30 hover:decoration-primary">Apply Change</button>
                        </div>
                        <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 transition-colors">
                            <span className="text-[10px] font-bold text-amber-500 uppercase mb-2 block">Maintenance Alert</span>
                            <p className="text-xs text-white/80 leading-relaxed">
                                Filter efficiency in Sector 4 is dropping (-8%). Predicted clogging in <span className="font-bold text-white">48 hours</span>. Schedule cleaning cycle.
                            </p>
                            <button className="mt-3 text-[10px] font-bold text-amber-500 underline decoration-amber-500/30 hover:decoration-amber-500">Schedule Task</button>
                        </div>
                        <div className="p-4 rounded-lg bg-cyan-400/5 border border-cyan-400/10 hover:bg-cyan-400/10 transition-colors">
                            <span className="text-[10px] font-bold text-cyan-400 uppercase mb-2 block">Resource Insight</span>
                            <p className="text-xs text-white/80 leading-relaxed">
                                Water usage is <span className="font-bold text-white">15% below average</span> while maintaining optimal humidity. Current misting algorithm is highly effective.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </MainLayout>
    );
};

export default PredictiveIntelligence;
