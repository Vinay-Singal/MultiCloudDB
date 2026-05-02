import { useState, useEffect } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  Server,
  Zap,
  ShieldCheck,
  ExternalLink,
  Bell,
  Search,
  Globe,
  Lock,
  Cpu,
  Activity,
  HardDrive,
  Database,
  Users,
} from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({
    total: 0,
    synced: 0,
    pending: 0,
    chartData: [],
  });
  const [realUsers, setRealUsers] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const COLORS = ["#10b981", "#f59e0b"];

  // Professional Simulation Data for Charts
  const throughputData = [
    { name: "00:00", aws: 45, azure: 38 },
    { name: "04:00", aws: 52, azure: 48 },
    { name: "08:00", aws: 85, azure: 77 },
    { name: "12:00", aws: 64, azure: 60 },
  ];

  const healthData = [
    {
      name: "AWS S3 Cluster",
      status: "99.9%",
      load: 42,
      region: "ap-southeast-1",
    },
    {
      name: "Azure Blob Node",
      status: "99.7%",
      load: 28,
      region: "central-india",
    },
    { name: "Mongo Atlas DB", status: "100%", load: 15, region: "global" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const sRes = await axios.get("http://localhost:5000/api/admin/stats");
        setStats(sRes.data);
        const uRes = await axios.get("http://localhost:5000/api/admin/users");
        setRealUsers(uRes.data);

        if (sRes.data.total > 0) {
          showToast("Security Audit: Multi-Cloud Nodes Healthy");
        }
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    };
    fetchData();
  }, [activeTab]);

  const showToast = (msg) => {
    const id = Date.now();
    setNotifications([{ id, msg }]);
    setTimeout(() => setNotifications([]), 5000);
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] w-full overflow-hidden">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 overflow-y-auto p-10 bg-white m-4 rounded-[40px] shadow-inner">
        {/* --- TOAST NOTIFICATION --- */}
        {notifications.map((n) => (
          <div
            key={n.id}
            className="fixed top-6 right-6 bg-slate-950 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 border-l-4 border-blue-500 z-50 animate-bounce"
          >
            <Bell size={18} className="text-blue-400" />
            <span className="text-sm font-bold">{n.msg}</span>
          </div>
        ))}

        {/* --- HEADER --- */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">
              <span className="text-blue-600">{activeTab}</span> Center
            </h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
              SRE NODE: CENTRAL-INDIA-01
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <div className="bg-slate-50 p-3 rounded-2xl border flex items-center px-4">
              <Search size={18} className="text-slate-400 mr-2" />
              <input
                type="text"
                placeholder="Search logs..."
                className="bg-transparent outline-none text-sm font-medium"
              />
            </div>
          </div>
        </header>

        {/* --- 1. OVERVIEW TAB --- */}
        {activeTab === "overview" && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <div className="grid grid-cols-3 gap-8">
              <div className="bg-slate-50 p-8 rounded-[35px] border flex items-center justify-between group">
                <div>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    Global Objects
                  </p>
                  <h3 className="text-5xl font-black text-slate-800">
                    {stats.total}
                  </h3>
                </div>
                <div className="bg-blue-600 p-5 rounded-3xl text-white shadow-lg shadow-blue-200">
                  <Server size={35} />
                </div>
              </div>
              <div className="bg-slate-50 p-8 rounded-[35px] border flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    System Load
                  </p>
                  <h3 className="text-5xl font-black text-slate-800">24%</h3>
                </div>
                <div className="bg-amber-500 p-5 rounded-3xl text-white shadow-lg shadow-amber-200">
                  <Activity size={35} />
                </div>
              </div>
              <div className="bg-slate-50 p-8 rounded-[35px] border flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    Users
                  </p>
                  <h3 className="text-5xl font-black text-slate-800">
                    {realUsers.length}
                  </h3>
                </div>
                <div className="bg-emerald-500 p-5 rounded-3xl text-white shadow-lg shadow-emerald-200">
                  <Users size={35} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[40px] border shadow-sm">
                <h4 className="font-black text-slate-800 mb-6 uppercase text-xs tracking-widest flex items-center gap-2">
                  <Zap size={16} className="text-blue-500" /> Traffic Flow
                </h4>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={throughputData}>
                    <defs>
                      <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#3b82f6"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#3b82f6"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#f1f5f9"
                    />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="aws"
                      stroke="#3b82f6"
                      strokeWidth={4}
                      fillOpacity={1}
                      fill="url(#colorPv)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-900 p-10 rounded-[40px] shadow-2xl text-white relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 opacity-10">
                  <Globe size={200} />
                </div>
                <h4 className="font-black mb-10 uppercase text-xs text-blue-400 tracking-[0.3em]">
                  Consistency Audit
                </h4>
                <div className="space-y-8">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="text-slate-400 font-bold text-xs uppercase">
                      Replication Status
                    </span>
                    <span className="text-emerald-400 font-black tracking-widest uppercase text-sm">
                      {stats.synced} Synced
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <span className="text-slate-400 font-bold text-xs uppercase">
                      RTO Target
                    </span>
                    <span className="text-white font-black tracking-tighter text-sm">
                      &lt; 1 min
                    </span>
                  </div>
                  <button className="w-full bg-blue-600 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase hover:bg-white hover:text-blue-600 transition-all shadow-xl">
                    DOWNLOAD SECURITY AUDIT
                  </button>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex flex-col items-center">
                <h4 className="font-black text-slate-800 mb-6 uppercase text-xs self-start tracking-widest">
                  Cloud Consistency Distribution
                </h4>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={stats.chartData}
                      innerRadius={70}
                      outerRadius={90}
                      paddingAngle={10}
                      dataKey="value"
                    >
                      {stats.chartData.map((e, i) => (
                        <Cell key={i} fill={COLORS[i]} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex gap-10 mt-4 font-bold text-xs uppercase">
                  <span className="flex items-center gap-2 text-emerald-600">
                    ● SYNCED
                  </span>
                  <span className="flex items-center gap-2 text-amber-600">
                    ● AWS ONLY
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- 2. USERS TAB (REAL DATA) --- */}
        {activeTab === "users" && (
          <div className="bg-white rounded-[40px] border overflow-hidden animate-in fade-in duration-500">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b font-black text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-8 text-center">Identity</th>
                  <th className="p-8">Operator Name</th>
                  <th className="p-8">File Volume</th>
                  <th className="p-8 text-right">Access</th>
                </tr>
              </thead>
              <tbody>
                {realUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b hover:bg-slate-50 transition-all group"
                  >
                    <td className="p-8 text-center">
                      <div className="w-14 h-14 rounded-3xl bg-slate-900 text-white flex items-center justify-center font-black text-xl mx-auto shadow-xl group-hover:bg-blue-600 transition-colors">
                        {user.name.charAt(0)}
                      </div>
                    </td>
                    <td className="p-8">
                      <p className="font-black text-slate-800 text-base">
                        {user.name}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {user.email}
                      </p>
                    </td>
                    <td className="p-8 font-black text-slate-600 text-sm">
                      <span className="bg-blue-50 px-4 py-2 rounded-xl text-blue-700 border border-blue-100">
                        {user.taskCount} Objects
                      </span>
                    </td>
                    <td className="p-8 text-right">
                      <button
                        onClick={() =>
                          alert(`Reviewing assets for: ${user.name}`)
                        }
                        className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-blue-600 hover:scale-110 transition-all shadow-sm group-hover:shadow-md"
                      >
                        <ExternalLink size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- 3. CLOUD HEALTH --- */}
        {activeTab === "cloud" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500">
            {healthData.map((node, i) => (
              <div
                key={i}
                className="bg-white p-10 rounded-[45px] border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-2xl transition-all"
              >
                <div className="absolute -top-10 -right-10 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <Cpu size={150} />
                </div>
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-600 p-4 rounded-3xl text-white shadow-lg shadow-blue-200">
                      <HardDrive size={30} />
                    </div>
                    <div>
                      <h3 className="font-black text-slate-800 uppercase tracking-widest text-lg">
                        {node.name}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-black uppercase">
                        {node.region}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100 text-xs font-black">
                    ONLINE
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-600 text-[10px] font-black rounded-full uppercase">
                    UPTIME: {node.status}
                  </span>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between text-xs font-black text-slate-500 uppercase">
                    <span>Capacity Utilization</span>
                    <span className="text-blue-600">{node.load}%</span>
                  </div>
                  <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${node.load}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* --- 4. SECURITY LOGS --- */}
        {activeTab === "security" && (
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="bg-slate-900 p-12 rounded-[50px] text-white shadow-2xl border border-white/5">
              <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-6">
                <ShieldCheck className="text-blue-500" size={30} />
                <h3 className="text-xl font-black uppercase tracking-[0.4em]">
                  Audit_Engine_v1.0
                </h3>
              </div>
              <div className="space-y-6 font-mono text-[11px]">
                <p className="text-emerald-400 flex gap-4">
                  <span className="opacity-40">09:00:12</span>{" "}
                  <span>[PASS]</span> CRC Checksum verified for AWS-S3 bucket
                  packet-291.
                </p>
                <p className="text-blue-400 flex gap-4">
                  <span className="opacity-40">09:05:45</span>{" "}
                  <span>[INFO]</span> Replication Job #9828 initiated for
                  Azure-Central.
                </p>
                <p className="text-red-400 flex gap-4 font-bold">
                  <span className="opacity-40">09:12:30</span>{" "}
                  <span>[AUTH]</span> Unauthorized access attempt blocked from
                  IP: 192.168.1.1
                </p>
                <p className="text-slate-500 animate-pulse">
                  09:15:00 [WAIT] Listening for incoming telemetry...
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
