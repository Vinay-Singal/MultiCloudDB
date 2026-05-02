import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { ShieldCheck, Activity, Zap, Server, Globe, Users, HardDrive, Database, Clock, ChevronRight, Bell, Info } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ total: 0, synced: 0, pending: 0, chartData: [] });
    const [usersList, setUsersList] = useState([]);
    const [notifications, setNotifications] = useState([]); // Notification state

    const throughputData = [
        { time: '10:00', aws: 400, azure: 240 },
        { time: '11:00', aws: 300, azure: 139 },
        { time: '12:00', aws: 200, azure: 980 },
        { time: '13:00', aws: 278, azure: 390 },
    ];

    const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

    // Function to add a notification toast
    const addNotify = (msg) => {
        const id = Date.now();
        setNotifications(prev => [{ id, msg }, ...prev]);
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 5000); // 5 seconds mein gayab ho jayega
    };

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const statsRes = await axios.get('http://localhost:5000/api/admin/stats');
                setStats(statsRes.data);
                
                setUsersList([
                    { id: 1, name: 'Vinay Singal', uploads: 14, primary: 'AWS', status: 'active' },
                    { id: 2, name: 'Tannu', uploads: 8, primary: 'Azure', status: 'idle' },
                    { id: 3, name: 'Adam Garcia', uploads: 21, primary: 'AWS', status: 'active' },
                ]);

                // Demo notification simulation
                if(statsRes.data.total > 0) {
                    addNotify("Cloud nodes synchronized across AWS & Azure regions.");
                }
            } catch (err) { console.error(err); }
        };
        fetchAllData();
    }, []);

    return (
        <div className="flex min-h-screen bg-[#F8FAFC] relative overflow-hidden">
            
            {/* --- NOTIFICATION TOAST SYSTEM --- */}
            <div className="fixed top-20 right-6 z-[100] flex flex-col gap-3 w-80">
                {notifications.map(n => (
                    <div key={n.id} className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-700 flex items-start gap-3 animate-in slide-in-from-right duration-300">
                        <div className="bg-blue-600 p-1.5 rounded-lg">
                            <Bell size={16} className="text-white animate-bounce" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">System Alert</p>
                            <p className="text-xs font-medium leading-relaxed">{n.msg}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 p-8 overflow-y-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                            <Activity className="text-blue-600" /> SRE CONSOLE
                        </h1>
                        <p className="text-slate-500 font-medium italic underline decoration-blue-200">Infrastructure Health & Real-time Replication</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-100"><Server size={24}/></div>
                        <div><p className="text-slate-400 text-[10px] font-black uppercase">Data Nodes</p><h3 className="text-xl font-black">{stats.total} Objects</h3></div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-emerald-500 p-3 rounded-2xl text-white shadow-lg shadow-emerald-100"><ShieldCheck size={24}/></div>
                        <div><p className="text-slate-400 text-[10px] font-black uppercase">Consistency</p><h3 className="text-xl font-black">99.9% Ready</h3></div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className="bg-amber-500 p-3 rounded-2xl text-white shadow-lg shadow-amber-100"><Zap size={24}/></div>
                        <div><p className="text-slate-400 text-[10px] font-black uppercase">Avg Latency</p><h3 className="text-xl font-black">58.2s</h3></div>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5"><Activity size={100}/></div>
                    <h3 className="font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-tighter italic z-10 relative">
                         Throughput Analytics (Mbps)
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={throughputData}>
                            <defs>
                                <linearGradient id="colorAws" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="time" hide />
                            <Tooltip contentStyle={{borderRadius: '12px', border: 'none', backgroundColor: '#0f172a', color: '#fff'}} />
                            <Area type="monotone" dataKey="aws" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorAws)" />
                            <Area type="monotone" dataKey="azure" stroke="#818cf8" strokeWidth={2} strokeDasharray="8 4" fill="none" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-slate-900 rounded-[40px] p-10 text-white shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8 border border-white/10">
                    <div className="flex items-center gap-6">
                        <div className="bg-blue-500/20 p-5 rounded-full border border-blue-500/30">
                            <Globe className="text-blue-400 animate-spin-slow" size={40} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black tracking-tight">DR REGISTRY REPORT</h2>
                            <p className="text-blue-300 text-xs font-bold uppercase tracking-[0.2em]">Global Availability Enabled</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                        <div><p className="text-[9px] font-bold text-slate-500">RTO</p><p className="text-lg font-black tracking-tighter text-emerald-400">0.8s</p></div>
                        <div><p className="text-[9px] font-bold text-slate-500">SECURITY</p><p className="text-lg font-black tracking-tighter">TLS 1.3</p></div>
                        <div><p className="text-[9px] font-bold text-slate-500">PRIMARY</p><p className="text-lg font-black tracking-tighter text-orange-500">AWS</p></div>
                        <div><p className="text-[9px] font-bold text-slate-500">BACKUP</p><p className="text-lg font-black tracking-tighter text-blue-500">AZURE</p></div>
                    </div>
                </div>
            </div>

            {/* ASIDE BAR */}
            <aside className="w-[380px] bg-white border-l border-slate-200 p-8 flex flex-col gap-10 shadow-[-20px_0_40px_rgba(0,0,0,0.03)] z-10">
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Fleet</h3>
                        <div className="bg-slate-100 p-1 rounded-md text-slate-400"><Info size={12}/></div>
                    </div>
                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-6 text-white shadow-2xl shadow-blue-200">
                        <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">Total Operators</p>
                        <h4 className="text-5xl font-black mt-2 tabular-nums">0{usersList.length}</h4>
                        <div className="mt-6 flex items-center gap-2 text-[10px] bg-white/10 p-3 rounded-2xl backdrop-blur-md">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
                            {usersList.filter(u => u.status === 'active').length} Operators Streaming Data
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">User Telemetry</h3>
                    <div className="space-y-5">
                        {usersList.map(user => (
                            <div key={user.id} className="group p-4 rounded-2xl border border-transparent hover:border-blue-100 hover:bg-blue-50/40 transition-all duration-300 cursor-pointer">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xs font-black text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-slate-800">{user.name}</p>
                                            <p className="text-[9px] font-bold text-slate-400 uppercase">{user.primary} NODE</p>
                                        </div>
                                    </div>
                                    <div className="text-[10px] font-black text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {user.uploads} UNITS
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Regional Distribution</h3>
                    <div className="flex h-14 gap-2">
                        <div className="bg-orange-500 h-full rounded-2xl flex-1 flex flex-col items-center justify-center shadow-lg shadow-orange-100">
                            <span className="text-[8px] font-black text-orange-200 uppercase">AWS</span>
                            <span className="text-xs font-black text-white">60%</span>
                        </div>
                        <div className="bg-blue-500 h-full rounded-2xl flex-[0.8] flex flex-col items-center justify-center shadow-lg shadow-blue-100">
                            <span className="text-[8px] font-black text-blue-200 uppercase">AZ</span>
                            <span className="text-xs font-black text-white">40%</span>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default AdminDashboard;