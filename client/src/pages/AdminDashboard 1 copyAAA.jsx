import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
    // Ye data backend se aayega, abhi dummy hai demo ke liye
    const statsData = [
        { name: 'AWS Only', value: 4 },
        { name: 'Replicated (Azure)', value: 12 },
    ];
    const COLORS = ['#FF8042', '#00C49F'];

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-8 text-gray-800 underline decoration-blue-500">
                System Monitoring Dashboard (Admin)
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Chart 1: Replication Latency */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="font-semibold mb-4">Replication Latency (Seconds)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={[{name: 'T1', d: 59}, {name: 'T2', d: 61}, {name: 'T3', d: 60}]}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="d" stroke="#3b82f6" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Chart 2: Cloud Health */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="font-semibold mb-4">Cross-Cloud Sync Status</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={statsData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                                {statsData.map((entry, index) => <Cell key={index} fill={COLORS[index]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="flex justify-center gap-4 text-xs font-bold mt-4">
                        <span className="text-orange-500">● AWS ONLY (In-Progress)</span>
                        <span className="text-green-500">● SYNCED (Azure Ready)</span>
                    </div>
                </div>
                {/* Architecture Report*/}
                <div className="mt-10 p-6 bg-slate-900 text-white rounded-2xl shadow-2xl">
    <h2 className="text-xl font-bold mb-4 border-b border-slate-700 pb-2">Multi-Cloud Strategy Report</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div className="space-y-2">
            <p className="text-blue-400 font-bold">RTO (Recovery Time Objective)</p>
            <p className="text-slate-300">Target: &lt; 1 Minute</p>
            <p className="text-green-400 font-mono">Actual: 0.8s (Automatic Failover)</p>
        </div>
        <div className="space-y-2">
            <p className="text-blue-400 font-bold">Consistency Model</p>
            <p className="text-slate-300">Asynchronous Cross-Cloud Replication</p>
        </div>
        <div className="space-y-2">
            <p className="text-blue-400 font-bold">Storage Providers</p>
            <p className="text-slate-300">AWS S3 (US-East-1) / Azure Blob (Central India)</p>
        </div>
    </div>
</div>
            </div>
        </div>
    );
};

export default AdminDashboard;