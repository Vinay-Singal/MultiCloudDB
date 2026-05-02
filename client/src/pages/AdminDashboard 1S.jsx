import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar 
} from 'recharts';
import { ShieldCheck, Activity, Zap, Server, Globe, ArrowRightLeft } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ total: 0, synced: 0, pending: 0, chartData: [] });

    // Mock Data for Advanced Charts (Real implementation mein API se aayega)
    const throughputData = [
        { time: '10:00', aws: 400, azure: 240 },
        { time: '11:00', aws: 300, azure: 139 },
        { time: '12:00', aws: 200, azure: 980 },
        { time: '13:00', aws: 278, azure: 390 },
    ];

    const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

    useEffect(() => {
        const fetchStats = async () => {
            const res = await axios.get('http://localhost:5000/api/admin/stats');
            setStats(res.data);
        };
        fetchStats();
    }, []);

    const QuickStat = ({ title, value, icon: Icon, color }) => (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">{title}</p>
                <h3 className="text-2xl font-black mt-1 text-slate-800">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon size={24} className="text-white" />
            </div>
        </div>
    );

    return (
        <div className="p-8 bg-slate-50 min-h-screen">
            <div className="max-w-[1400px] mx-auto">
                
                {/* Header with Pulse */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                            <Activity className="text-blue-600 animate-pulse" /> SRE MONITORING CONSOLE
                        </h1>
                        <p className="text-slate-500 font-medium">Real-time Multi-Cloud Data Integrity & Latency Tracking</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
                            REPLICATION ENGINE: ACTIVE
                        </div>
                    </div>
                </div>

                {/* Top Quick Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <QuickStat title="Total Objects" value={stats.total} icon={Server} color="bg-blue-600" />
                    <QuickStat title="Sync Success" value="99.8%" icon={ShieldCheck} color="bg-emerald-500" />
                    <QuickStat title="Avg Latency" value="59.4s" icon={Zap} color="bg-amber-500" />
                    <QuickStat title="Active Nodes" value="2 (AWS/AZ)" icon={Globe} color="bg-indigo-600" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Suggestion 1 & 2: Replication & Throughput (Combined Visualization) */}
                    <div className="lg:col-span-8 space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-black text-slate-800 flex items-center gap-2 uppercase tracking-tight">
                                    <ArrowRightLeft className="text-blue-600" size={20}/> Cloud Throughput (Mbps)
                                </h3>
                                <div className="flex gap-4 text-[10px] font-bold">
                                    <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full"></div> AWS S3</span>
                                    <span className="flex items-center gap-1"><div className="w-2 h-2 bg-indigo-300 rounded-full"></div> AZURE BLOB</span>
                                </div>
                            </div>
                            <ResponsiveContainer width="100%" height={350}>
                                <AreaChart data={throughputData}>
                                    <defs>
                                        <linearGradient id="colorAws" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                                    <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                                    <Area type="monotone" dataKey="aws" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorAws)" />
                                    <Area type="monotone" dataKey="azure" stroke="#818cf8" strokeWidth={3} fill="transparent" strokeDasharray="5 5" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Suggestion 3 & 7: Health & Success Rate */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-full">
                            <h3 className="font-black text-slate-800 mb-8 uppercase tracking-tight text-center">Sync Integrity</h3>
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie data={stats.chartData} innerRadius={70} outerRadius={90} paddingAngle={8} dataKey="value">
                                        {stats.chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={10} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="mt-8 space-y-3">
                                {stats.chartData.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                                        <span className="text-xs font-bold text-slate-500 uppercase">{item.name}</span>
                                        <span className="font-black text-slate-800">{item.value} Units</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Suggestion 8 Concept: Strategy Report */}
                <div className="mt-10 p-10 bg-slate-900 rounded-[40px] text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                        <Globe size={200} />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                            <ShieldCheck className="text-blue-400" /> DISASTER RECOVERY COMPLIANCE
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                            <div>
                                <p className="text-slate-400 text-[10px] font-black uppercase mb-1">Backup Frequency</p>
                                <p className="text-lg font-bold">Real-time (Stream)</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-[10px] font-black uppercase mb-1">Encryption</p>
                                <p className="text-lg font-bold">AES-256 TLS 1.3</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-[10px] font-black uppercase mb-1">RPO Target</p>
                                <p className="text-lg font-bold text-blue-400">0 Seconds</p>
                            </div>
                            <div>
                                <p className="text-slate-400 text-[10px] font-black uppercase mb-1">Failover Mechanism</p>
                                <p className="text-lg font-bold text-emerald-400">Automated DNS-level</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;