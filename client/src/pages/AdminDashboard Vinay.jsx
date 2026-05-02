import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminSidebar from './AdminSidebar';
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, BarChart, Bar 
} from 'recharts';
import { Server, Zap, ShieldCheck, ExternalLink, Bell, Search, Globe, Lock, Cpu, Activity } from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({ total: 0, synced: 0, pending: 0, chartData: [] });
    const [realUsers, setRealUsers] = useState([]);

    const COLORS = ['#10b981', '#f59e0b'];

    // Mock data for Cloud Health Tab
    const healthData = [
        { name: 'AWS S3', status: '99.9%', load: 45 },
        { name: 'Azure Blob', status: '99.7%', load: 32 },
        { name: 'DB Cluster', status: '100%', load: 12 },
    ];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const sRes = await axios.get('http://localhost:5000/api/admin/stats');
                setStats(sRes.data);
                const uRes = await axios.get('http://localhost:5000/api/admin/users');
                setRealUsers(uRes.data);
            } catch (err) { console.error(err); }
        };
        fetchData();
    }, [activeTab]);

    return (
        <div className="flex h-screen bg-[#F8FAFC]">
            <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="flex-1 overflow-y-auto p-10">
                
                {/* --- TOP HEADER --- */}
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
                            System <span className="text-blue-600">{activeTab}</span>
                        </h2>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">SRE NODE: CENTRAL-INDIA-01</p>
                    </div>
                    <div className="flex gap-4 items-center">
                        <div className="bg-white p-2 rounded-xl shadow-sm flex items-center px-4 border border-slate-200">
                            <Search size={16} className="text-slate-400 mr-2" />
                            <input type="text" placeholder="Search logs..." className="bg-transparent outline-none text-sm" />
                        </div>
                        <button className="bg-white p-3 rounded-xl shadow-sm text-slate-500 relative hover:text-blue-600 transition">
                            <Bell size={20} />
                            <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></div>
                        </button>
                    </div>
                </header>

                {/* --- 1. OVERVIEW TAB --- */}
                {activeTab === 'overview' && (
                    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="grid grid-cols-3 gap-6">
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex items-center justify-between">
                                <div>
                                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Total Objects</p>
                                    <h3 className="text-4xl font-black text-slate-800">{stats.total}</h3>
                                </div>
                                <div className="bg-blue-100 p-4 rounded-2xl text-blue-600"><Server size={32}/></div>
                            </div>
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex items-center justify-between">
                                <div>
                                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Replication Lag</p>
                                    <h3 className="text-4xl font-black text-slate-800">59.2s</h3>
                                </div>
                                <div className="bg-amber-100 p-4 rounded-2xl text-amber-600"><Zap size={32}/></div>
                            </div>
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-slate-100 flex items-center justify-between">
                                <div>
                                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Sync Health</p>
                                    <h3 className="text-4xl font-black text-slate-800">99.8%</h3>
                                </div>
                                <div className="bg-emerald-100 p-4 rounded-2xl text-emerald-600"><ShieldCheck size={32}/></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex flex-col items-center">
                                <h4 className="font-black text-slate-800 mb-6 uppercase text-xs self-start tracking-widest">Cloud Consistency Distribution</h4>
                                <ResponsiveContainer width="100%" height={280}>
                                    <PieChart>
                                        <Pie data={stats.chartData} innerRadius={70} outerRadius={90} paddingAngle={10} dataKey="value">
                                            {stats.chartData.map((e, i) => <Cell key={i} fill={COLORS[i]} stroke="none" />)}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="flex gap-10 mt-4 font-bold text-xs uppercase">
                                    <span className="flex items-center gap-2 text-emerald-600">● SYNCED</span>
                                    <span className="flex items-center gap-2 text-amber-600">● AWS ONLY</span>
                                </div>
                            </div>
                            <div className="bg-slate-900 p-10 rounded-[40px] shadow-2xl text-white relative overflow-hidden">
                                <div className="absolute -bottom-10 -right-10 opacity-10"><Globe size={200}/></div>
                                <h4 className="font-black mb-10 uppercase text-xs text-blue-400 tracking-[0.3em]">Failover Strategy Report</h4>
                                <div className="space-y-8">
                                    <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                                        <span className="text-slate-400 font-bold text-xs uppercase">Primary Availability Zone</span>
                                        <span className="text-emerald-400 font-black tracking-widest">US-EAST-1</span>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                                        <span className="text-slate-400 font-bold text-xs uppercase">RTO Target</span>
                                        <span className="text-white font-black underline decoration-blue-500 underline-offset-4">&lt; 1 Minute</span>
                                    </div>
                                    <button className="w-full bg-blue-600 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase hover:bg-blue-700 transition-all hover:scale-105 shadow-xl shadow-blue-900/50">GENERATE PDF AUDIT</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- 2. USERS TAB --- */}
                {activeTab === 'users' && (
                    <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-right-8 duration-500">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50 border-b border-slate-100 font-black text-slate-400 uppercase text-[10px]">
                                <tr>
                                    <th className="p-8">Operator Identity</th>
                                    <th className="p-8">Deployments</th>
                                    <th className="p-8">Cloud Stack</th>
                                    <th className="p-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {realUsers.map(user => (
                                    <tr key={user._id} className="border-b border-slate-50 hover:bg-blue-50/20 transition-all group">
                                        <td className="p-8 flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-blue-100">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-800 text-sm tracking-tight">{user.name}</p>
                                                <p className="text-[10px] font-bold text-slate-400">{user.email}</p>
                                            </div>
                                        </td>
                                        <td className="p-8">
                                            <span className="bg-slate-100 px-4 py-2 rounded-xl text-[10px] font-black text-slate-600 uppercase tracking-widest">
                                                {user.taskCount || 0} RESOURCES
                                            </span>
                                        </td>
                                        <td className="p-8">
                                            <div className="flex gap-2">
                                                <span className="p-2 bg-orange-100 rounded-lg text-orange-600" title="AWS Active"><HardDrive size={14}/></span>
                                                <span className="p-2 bg-blue-100 rounded-lg text-blue-600" title="Azure Synced"><ShieldCheck size={14}/></span>
                                            </div>
                                        </td>
                                        <td className="p-8 text-right">
                                            <button className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-all group-hover:scale-110 shadow-sm">
                                                <ExternalLink size={18}/>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* --- 3. CLOUD HEALTH TAB --- */}
                {activeTab === 'cloud' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
                        {healthData.map((node, i) => (
                            <div key={i} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-slate-100 p-3 rounded-2xl text-slate-600"><Cpu size={24}/></div>
                                        <h3 className="font-black text-slate-800 uppercase tracking-widest text-sm">{node.name}</h3>
                                    </div>
                                    <span className="px-3 py-1 bg-emerald-100 text-emerald-600 text-[10px] font-black rounded-full uppercase">UPTIME: {node.status}</span>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                                        <span>Workload Distribution</span>
                                        <span>{node.load}%</span>
                                    </div>
                                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-600 transition-all duration-1000" style={{ width: `${node.load}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* --- 4. SECURITY LOGS TAB --- */}
                {activeTab === 'security' && (
                    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
                        <div className="bg-slate-900 p-8 rounded-[40px] text-white">
                            <h3 className="text-xs font-black text-blue-400 uppercase tracking-[0.3em] mb-8">Security Audit Logs</h3>
                            <div className="space-y-4 font-mono text-xs">
                                <div className="flex items-center gap-4 text-emerald-400">
                                    <span className="opacity-50">17:42:01</span>
                                    <span className="bg-emerald-400/20 px-2 py-0.5 rounded underline">SUCCESS</span>
                                    <span>Cloud replication verified for object #8122.</span>
                                </div>
                                <div className="flex items-center gap-4 text-blue-400">
                                    <span className="opacity-50">17:39:15</span>
                                    <span className="bg-blue-400/20 px-2 py-0.5 rounded underline">INFO</span>
                                    <span>System Admin performed global integrity check.</span>
                                </div>
                                <div className="flex items-center gap-4 text-amber-400">
                                    <span className="opacity-50">17:30:04</span>
                                    <span className="bg-amber-400/20 px-2 py-0.5 rounded underline">WARN</span>
                                    <span>Azure Blob latency spiked to 65.2s in Central India.</span>
                                </div>
                                <div className="flex items-center gap-4 text-slate-500 italic">
                                    <span className="opacity-50">17:22:59</span>
                                    <span>- - - System Idle - - -</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-white p-6 rounded-3xl flex-1 border border-slate-100 flex items-center gap-4 shadow-sm">
                                <Lock className="text-slate-400" />
                                <p className="text-xs font-bold text-slate-500 italic">All data transmissions are AES-256 GCM encrypted at the application layer.</p>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;