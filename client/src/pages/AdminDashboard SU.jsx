import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { ShieldCheck, Activity, Zap, Server, Globe, Users, HardDrive, Database, Clock, ChevronRight } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ total: 0, synced: 0, pending: 0, chartData: [] });
    const [usersList, setUsersList] = useState([]); // User aside data

    const throughputData = [
        { time: '10:00', aws: 400, azure: 240 },
        { time: '11:00', aws: 300, azure: 139 },
        { time: '12:00', aws: 200, azure: 980 },
        { time: '13:00', aws: 278, azure: 390 },
    ];

    const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                const statsRes = await axios.get('http://localhost:5000/api/admin/stats');
                setStats(statsRes.data);
                
                // Demo User List (Real app mein backend route bana sakte ho)
                setUsersList([
                    { id: 1, name: 'Vinay Singal', uploads: 14, primary: 'AWS', status: 'active' },
                    { id: 2, name: 'Tannu', uploads: 8, primary: 'Azure', status: 'idle' },
                    { id: 3, name: 'Adam Garcia', uploads: 21, primary: 'AWS', status: 'active' },
                ]);
            } catch (err) { console.error(err); }
        };
        fetchAllData();
    }, []);

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            
            {/* MAIN CONTENT AREA (Left 75%) */}
            <div className="flex-1 p-8 overflow-y-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                            <Activity className="text-blue-600" /> SRE CONSOLE
                        </h1>
                        <p className="text-slate-500 font-medium">Infrastructure Health & Real-time Replication</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="bg-blue-100 p-3 rounded-xl text-blue-600"><Server size={24}/></div>
                        <div><p className="text-slate-400 text-[10px] font-black uppercase">Data Nodes</p><h3 className="text-xl font-black">{stats.total} Objects</h3></div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600"><ShieldCheck size={24}/></div>
                        <div><p className="text-slate-400 text-[10px] font-black uppercase">Consistency</p><h3 className="text-xl font-black">99.9% Ready</h3></div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className="bg-amber-100 p-3 rounded-xl text-amber-600"><Zap size={24}/></div>
                        <div><p className="text-slate-400 text-[10px] font-black uppercase">Avg Latency</p><h3 className="text-xl font-black">58.2s</h3></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    {/* Throughput Area Chart */}
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <h3 className="font-black text-slate-800 mb-6 flex items-center gap-2 uppercase tracking-tighter italic">
                            <ArrowRightLeft className="text-blue-600" size={20}/> Replication Throughput
                        </h3>
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={throughputData}>
                                <defs>
                                    <linearGradient id="colorAws" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="time" hide />
                                <Tooltip />
                                <Area type="monotone" dataKey="aws" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorAws)" />
                                <Area type="monotone" dataKey="azure" stroke="#818cf8" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* DR Strategy Report */}
                    <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <Globe className="text-blue-400 animate-spin-slow" />
                            <h2 className="text-xl font-black">DR REGISTRY REPORT</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-80">
                            <div><p className="text-[9px] font-bold text-slate-400">RTO</p><p className="text-sm font-black">0.8s (Instant)</p></div>
                            <div><p className="text-[9px] font-bold text-slate-400">ENCRYPTION</p><p className="text-sm font-black">AES-256 GCM</p></div>
                            <div><p className="text-[9px] font-bold text-slate-400">PRIMARY</p><p className="text-sm font-black text-orange-400">AWS S3</p></div>
                            <div><p className="text-[9px] font-bold text-slate-400">SECONDARY</p><p className="text-sm font-black text-blue-400">AZURE BLOB</p></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ASIDE BAR (Right 25%) */}
            <aside className="w-[350px] bg-white border-l border-slate-200 p-6 flex flex-col gap-8 shadow-[-10px_0_30px_rgba(0,0,0,0.02)]">
                
                {/* Total Users Section */}
                <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
                        User Registry <Users size={14}/>
                    </h3>
                    <div className="bg-blue-600 rounded-2xl p-5 text-white shadow-lg shadow-blue-200">
                        <p className="text-xs opacity-70">Total Registered Users</p>
                        <h4 className="text-4xl font-black mt-1">0{usersList.length}</h4>
                        <div className="mt-4 flex items-center gap-2 text-[10px] bg-white/20 p-2 rounded-lg">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                            {usersList.filter(u => u.status === 'active').length} Users Online Now
                        </div>
                    </div>
                </div>

                {/* Users Activity List */}
                <div className="flex-1 overflow-y-auto">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Activity Monitor</h3>
                    <div className="space-y-4">
                        {usersList.map(user => (
                            <div key={user.id} className="group p-3 rounded-xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/50 transition-all cursor-pointer">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-bold text-slate-800">{user.name}</p>
                                            <div className="flex items-center gap-1 mt-0.5">
                                                <Clock size={10} className="text-slate-400"/>
                                                <p className="text-[9px] text-slate-400">Last: 2m ago</p>
                                            </div>
                                        </div>
                                    </div>
                                    <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-500"/>
                                </div>
                                <div className="mt-3 flex gap-2">
                                    <span className="text-[8px] font-black px-2 py-0.5 rounded bg-slate-100 text-slate-500 uppercase">{user.uploads} Uploads</span>
                                    <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${user.primary === 'AWS' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                                        Pref: {user.primary}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cloud Distribution Chart (Mini) */}
                <div className="pt-6 border-t border-slate-100">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
                        Integrity Split <PieIcon size={14}/>
                    </h3>
                    <div className="flex h-12 gap-1">
                        <div className="bg-emerald-500 h-full rounded-l-lg flex-1 flex items-center justify-center text-[10px] text-white font-bold">AWS</div>
                        <div className="bg-blue-500 h-full rounded-r-lg flex-[0.8] flex items-center justify-center text-[10px] text-white font-bold">AZURE</div>
                    </div>
                    <p className="text-[9px] text-center mt-2 text-slate-400 italic">Syncing across 2 Availability Zones</p>
                </div>

            </aside>
        </div>
    );
};

const PieIcon = ({size}) => <PieChart size={size}><Pie data={[{v:1}]} dataKey="v" fill="#8884d8"/></PieChart>;
const ArrowRightLeft = ({size, className}) => <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>;

export default AdminDashboard;