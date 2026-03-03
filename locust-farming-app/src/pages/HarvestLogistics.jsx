import React from 'react';
import MainLayout from '../components/MainLayout';

const HarvestLogistics = () => {
    return (
        <MainLayout title="Harvest & Logistics" subtitle="Operations Dashboard">
            <div className="flex flex-col h-full overflow-hidden">
                {/* Dashboard Content Scroll Area */}
                <div className="flex-1 overflow-y-auto p-8 relative z-10 custom-scrollbar">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <span className="text-sage-accent text-xs uppercase font-bold tracking-wider">Ready State:</span>
                                <span className="bg-primary/20 text-primary text-[10px] font-black px-2 py-1 rounded border border-primary/30 uppercase">Operational</span>
                            </div>
                            <button className="bg-primary text-background-dark px-6 py-2 rounded-lg text-sm font-black hover:brightness-110 transition-all uppercase tracking-tight status-glow">
                                Confirm Harvest
                            </button>
                        </div>
                        <div className="text-sage-accent text-xs font-mono">SYSTEM_EPOCH: 17293.42</div>
                    </div>

                    {/* Ready Queue KPI Section */}
                    <section className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-white font-bold flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary text-sm">queue</span>
                                Ready Queue <span className="text-sage-accent/50 font-normal text-xs ml-2">— Containers marked for immediate harvest</span>
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {/* KPI Card 1 */}
                            <div className="bg-slate-neutral p-5 rounded-xl border border-primary/20 hover:border-primary/50 transition-all group">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="text-primary font-mono text-lg font-bold">C-104</span>
                                    <span className="bg-primary/10 text-primary text-[10px] px-2 py-0.5 rounded border border-primary/20 uppercase font-bold">Priority</span>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-sage-accent">Quality Index</span>
                                            <span className="text-primary font-bold">98%</span>
                                        </div>
                                        <div className="w-full bg-background-dark h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-primary h-full w-[98%] status-glow"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-sage-accent">Biomass</span>
                                            <span className="text-white font-bold">1.2t <span className="text-primary text-[10px] ml-1">▲0.5%</span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* KPI Card 2 */}
                            <div className="bg-slate-neutral p-5 rounded-xl border border-primary/10 hover:border-primary/50 transition-all">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="text-primary font-mono text-lg font-bold">B-102</span>
                                    <span className="text-sage-accent/40 text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase font-bold">Standard</span>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-sage-accent">Quality Index</span>
                                            <span className="text-white font-bold">94%</span>
                                        </div>
                                        <div className="w-full bg-background-dark h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-primary h-full w-[94%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-sage-accent">Biomass</span>
                                            <span className="text-white font-bold">0.9t <span className="text-primary text-[10px] ml-1">▲0.3%</span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* KPI Card 3 */}
                            <div className="bg-slate-neutral p-5 rounded-xl border border-primary/10 hover:border-primary/50 transition-all">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="text-primary font-mono text-lg font-bold">A-205</span>
                                    <span className="text-sage-accent/40 text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase font-bold">Standard</span>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-sage-accent">Quality Index</span>
                                            <span className="text-white font-bold">91%</span>
                                        </div>
                                        <div className="w-full bg-background-dark h-1.5 rounded-full overflow-hidden">
                                            <div className="bg-primary/50 h-full w-[91%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-sage-accent">Biomass</span>
                                            <span className="text-white font-bold">1.4t <span className="text-red-500 text-[10px] ml-1">▼0.2%</span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* KPI Card 4 */}
                            <div className="bg-slate-neutral p-5 rounded-xl border border-primary/10 hover:border-primary/50 transition-all opacity-70">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="text-primary font-mono text-lg font-bold">D-092</span>
                                    <span className="text-sage-accent/40 text-[10px] px-2 py-0.5 rounded border border-white/10 uppercase font-bold">Queued</span>
                                </div>
                                <div className="space-y-4 text-center py-2">
                                    <span className="text-[10px] text-sage-accent/60 italic uppercase tracking-widest">Awaiting Calibration</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Main Grid: Map & Schedule */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pb-6">
                        {/* Logistics Status Map Widget */}
                        <div className="xl:col-span-2 flex flex-col gap-4">
                            <div className="bg-slate-neutral rounded-xl border border-primary/20 flex flex-col h-[400px] overflow-hidden">
                                <div className="p-4 border-b border-primary/10 flex items-center justify-between">
                                    <h3 className="text-white text-sm font-bold flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-sm">map</span>
                                        Real-Time Logistics Track
                                    </h3>
                                    <div className="flex gap-2">
                                        <div className="bg-background-dark px-3 py-1 rounded text-[10px] font-bold text-primary flex items-center gap-1">
                                            <span className="size-1.5 bg-primary rounded-full animate-ping"></span> T-800 Active
                                        </div>
                                        <div className="bg-background-dark px-3 py-1 rounded text-[10px] font-bold text-sage-accent/60">
                                            T-802 Idle
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-1 relative bg-background-dark overflow-hidden cursor-crosshair">
                                    {/* Simulated Map */}
                                    <div className="absolute inset-0 grid-overlay opacity-20"></div>
                                    {/* Map Labels/Icons */}
                                    <div className="absolute top-1/4 left-1/3 text-primary/30 font-bold uppercase tracking-widest text-4xl pointer-events-none">Sector_7</div>
                                    {/* Vehicle 1 */}
                                    <div className="absolute top-[60%] left-[45%] group">
                                        <div className="size-4 bg-primary border-2 border-white rounded-sm status-glow rotate-45 transform"></div>
                                        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-background-dark border border-primary p-2 rounded whitespace-nowrap z-20 hidden group-hover:block">
                                            <p className="text-[10px] font-bold text-white">T-800: En Route to Bay 4</p>
                                            <p className="text-[8px] text-primary">Load: 14.2t / ETA: 12m</p>
                                        </div>
                                        <div className="absolute top-0 left-0 size-20 -translate-x-1/2 -translate-y-1/2 border border-primary/10 rounded-full animate-ping"></div>
                                    </div>
                                    {/* Vehicle 2 */}
                                    <div className="absolute top-[30%] left-[70%] group">
                                        <div className="size-3 bg-sage-accent/50 border border-white/20 rounded-full rotate-45 transform"></div>
                                        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-background-dark border border-primary/20 p-2 rounded whitespace-nowrap z-20 hidden group-hover:block">
                                            <p className="text-[10px] font-bold text-white">T-802: Maintenance</p>
                                            <p className="text-[8px] text-sage-accent">Status: Idle @ Hub_A</p>
                                        </div>
                                    </div>
                                    <img
                                        className="w-full h-full object-cover opacity-10"
                                        data-alt="Technical industrial site map showing logistics routes"
                                        data-location="Chicago"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDS9hRVk6nqLVshaZDOhtk2GBsAJ0htOD9UdP13_ffN3WU7Oi2YYjdbjPSkx7GfRV56zeEiuuzaCARlRWyrk1VOhQ1t-n99-eRXIk2tHMQc2PoMVyaJgHJhErQQiX3Tm02k3I9jTHlbxWHDF61umCNvNcsR5KQR3ybTxH9wIoWrUXgbjNb9kFnBWyCiC4hoMN8RqWR_G122cvvKCyavTXVni26IjOOEaR0Y-GTCboWDVKu9k82U_CIQ1TLt12js6yQKZdx4whmOfCw"
                                    />
                                </div>
                            </div>

                            {/* Resource Allocation Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-slate-neutral p-4 rounded-xl border border-primary/10">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-bold text-white uppercase tracking-wider">Staff Allocation</span>
                                        <span className="text-[10px] text-primary font-mono">12/15 ACTIVE</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="flex -space-x-3 overflow-hidden">
                                            <img className="inline-block size-8 rounded-full ring-2 ring-slate-neutral" data-alt="Profile photo of harvest team member 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxkzEan1qYP92rZA8tW5nctUL9TJfrI-BhmeZ6eu9j0vGFmrqJBHXW6aW-WKvYrD3KF2L-lbtNP1QuaXFPPEsFmHKzLNY1Wyv0M8FBBo3VhsLUH51HghsaQ8q9osYS4qzzb87-yxYymM43Yi-Q5ZL-7UlGXXjF2lck_KaVb7lsKQpBEn7dhWlCGCTp6ZhbbwYEmifgFOtN7QTxirolVyLsRmOrMAzuRP_m1_gXPUyjihQt0Q8UYPpfFeFn5-FDjtri5imLJl3051k" />
                                            <img className="inline-block size-8 rounded-full ring-2 ring-slate-neutral" data-alt="Profile photo of harvest team member 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDxniTrOQrhzVd2DEiOQv7TshzEx7Lo9OuNYnF4OFv58te67MW5ccs0wKMxDc0k47wmqEfQ-MG2RkHE94hEiUR5IxJZdCfIoFLjih3Vw477bqIc6c_wSumGCyGkTaxM7jXvDV7rmI2SWnZ4RW_CT4e5LS-DtHAp-KtsC-fOP95__ACcMcmPLP4ySkv1jK1ORXaHG4TYcxHHSsYsfLFIaunrRn5ykrsOtyNPcxNAUz2oroDzbrzE-FZQQB8h_nj8_lzDYnb9psXyTg" />
                                            <img className="inline-block size-8 rounded-full ring-2 ring-slate-neutral" data-alt="Profile photo of harvest team member 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5wGHlEW8HjSg4e2X_cwZ_8geabBKUV3G8ya69LZdwW9PfxzpujCBvmVxSSl7v0TiPIXON9xa5v_gBQq15PRpD7WHQD-UqPO7gftGmpiwOTQ09lsCuxKGhw2fYlOaR4l-2Y7966x-oW4LIFh1ReACgMJxbVelN9BHxpzfOdaD5PAHrhsNOGHL4w8dgCYaN4IHYrTSzicyEH5uSABn9rkQZkd4ZCe6aTdq0FF_wO9JWZbhndBDEXvdMIoK_1Np8uOFLboRlXMAmWwc" />
                                            <div className="flex items-center justify-center size-8 rounded-full ring-2 ring-slate-neutral bg-primary/20 text-primary text-[10px] font-bold">+9</div>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[10px] text-sage-accent mb-1 uppercase tracking-tight font-medium">Duty Cycles</p>
                                            <div className="h-1 bg-background-dark rounded-full overflow-hidden">
                                                <div className="h-full bg-primary w-4/5"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-slate-neutral p-4 rounded-xl border border-primary/10">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-bold text-white uppercase tracking-wider">Inventory: Crates</span>
                                        <span className="text-[10px] text-primary font-mono">450 AVAIL</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 flex items-center justify-center bg-primary/5 rounded border border-primary/10">
                                            <span className="material-symbols-outlined text-primary">inventory</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-[10px] text-sage-accent mb-1 uppercase tracking-tight font-medium">Storage Capacity</p>
                                            <div className="h-1 bg-background-dark rounded-full overflow-hidden">
                                                <div className="h-full bg-primary w-2/3"></div>
                                            </div>
                                            <div className="flex justify-between text-[8px] mt-1 uppercase text-sage-accent/50 font-bold">
                                                <span>Allocated: 150</span>
                                                <span>Free: 300</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Today's Schedule Vertical Timeline */}
                        <div className="bg-slate-neutral rounded-xl border border-primary/20 flex flex-col h-full min-h-[500px]">
                            <div className="p-4 border-b border-primary/10">
                                <h3 className="text-white text-sm font-bold flex items-center gap-2 uppercase tracking-wide">
                                    <span className="material-symbols-outlined text-primary text-sm">event_repeat</span>
                                    Today's Schedule
                                </h3>
                            </div>
                            <div className="flex-1 p-6 relative overflow-y-auto custom-scrollbar">
                                {/* Timeline Line */}
                                <div className="absolute left-6 top-6 bottom-6 w-px bg-primary/20"></div>
                                <div className="flex flex-col gap-8 relative">
                                    {/* Event 1: Completed */}
                                    <div className="flex gap-4 relative">
                                        <div className="size-3 rounded-full bg-primary border-4 border-background-dark relative z-10 left-[0.35rem] mt-1.5 shadow-[0_0_8px_rgba(60,230,25,0.4)]"></div>
                                        <div className="flex-1 bg-background-dark/50 p-4 rounded-lg border border-primary/10 opacity-50">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-[10px] font-black text-primary font-mono uppercase tracking-tighter">06:00 - Complete</span>
                                                <span className="material-symbols-outlined text-primary text-xs">check_circle</span>
                                            </div>
                                            <h4 className="text-white text-xs font-bold uppercase tracking-tight">Morning Harvest Start</h4>
                                            <p className="text-[10px] text-sage-accent mt-1">Containers C-101 to C-103 cleared. 3.4t yield reported.</p>
                                        </div>
                                    </div>
                                    {/* Event 2: Active */}
                                    <div className="flex gap-4 relative">
                                        <div className="size-3 rounded-full bg-primary border-4 border-background-dark relative z-10 left-[0.35rem] mt-1.5 animate-pulse shadow-[0_0_12px_rgba(60,230,25,0.6)]"></div>
                                        <div className="flex-1 bg-primary/5 p-4 rounded-lg border border-primary/30">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-[10px] font-black text-primary font-mono uppercase tracking-tighter">10:00 - ACTIVE</span>
                                                <div className="flex gap-1">
                                                    <span className="size-1 rounded-full bg-primary"></span>
                                                    <span className="size-1 rounded-full bg-primary/20"></span>
                                                </div>
                                            </div>
                                            <h4 className="text-white text-xs font-bold uppercase tracking-tight">B-Block Harvest Cycle</h4>
                                            <p className="text-[10px] text-sage-accent mt-1 font-medium">Team Beta (R. Miller, J. Doe) operating in Bay 2.</p>
                                            <div className="mt-3 flex items-center gap-2">
                                                <div className="h-1 flex-1 bg-background-dark rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary w-3/4"></div>
                                                </div>
                                                <span className="text-[8px] text-primary font-black uppercase">75%</span>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Event 3: Upcoming */}
                                    <div className="flex gap-4 relative">
                                        <div className="size-3 rounded-full bg-sage-accent/20 border-4 border-background-dark relative z-10 left-[0.35rem] mt-1.5"></div>
                                        <div className="flex-1 bg-background-dark/30 p-4 rounded-lg border border-white/5">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-[10px] font-black text-sage-accent/60 font-mono uppercase tracking-tighter">13:30 - QUEUED</span>
                                            </div>
                                            <h4 className="text-white/60 text-xs font-bold uppercase tracking-tight">Logistics Pickup [T-800]</h4>
                                            <p className="text-[10px] text-sage-accent/40 mt-1">Direct route to Distribution Hub A. Capacity: 18.0t</p>
                                        </div>
                                    </div>
                                    {/* Event 4: Upcoming */}
                                    <div className="flex gap-4 relative">
                                        <div className="size-3 rounded-full bg-sage-accent/20 border-4 border-background-dark relative z-10 left-[0.35rem] mt-1.5"></div>
                                        <div className="flex-1 bg-background-dark/30 p-4 rounded-lg border border-white/5">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-[10px] font-black text-sage-accent/60 font-mono uppercase tracking-tighter">16:00 - QUEUED</span>
                                            </div>
                                            <h4 className="text-white/60 text-xs font-bold uppercase tracking-tight">Quality Audit: D-Block</h4>
                                            <p className="text-[10px] text-sage-accent/40 mt-1">Calibration of sensor array D-90 to D-98.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-4 bg-primary/5 rounded-b-xl border-t border-primary/10">
                                <button className="w-full py-2 text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:bg-primary/10 transition-colors">View Full Calendar</button>
                            </div>
                        </div>
                    </div>

                    {/* Footer / System Status Bar */}
                    <footer className="h-10 border-t border-primary/10 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
                                <span className="text-[8px] font-black text-primary uppercase tracking-widest">Mainframe Link: STABLE</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="size-1.5 rounded-full bg-primary"></span>
                                <span className="text-[8px] font-black text-primary uppercase tracking-widest">Sat-Comm: ENCRYPTED</span>
                            </div>
                        </div>
                        <div className="text-[8px] text-sage-accent/40 font-mono flex gap-4 uppercase tracking-tighter">
                            <span>COORD: 41.8781° N, 87.6298° W</span>
                            <span>OS_VER: 4.8.2-INDUSTRIAL</span>
                        </div>
                    </footer>
                </div>
            </div>
        </MainLayout>
    );
};

export default HarvestLogistics;
