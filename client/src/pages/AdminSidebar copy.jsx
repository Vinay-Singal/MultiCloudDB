import { Users, Activity, ShieldCheck, Database, LayoutDashboard } from 'lucide-react';

const AdminSidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'users', label: 'User Registry', icon: Users },
        { id: 'cloud', label: 'Cloud Health', icon: Database },
        { id: 'security', label: 'Security Logs', icon: ShieldCheck },
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col border-r border-slate-800">
            <div className="p-8 border-b border-slate-800">
                <h2 className="text-xl font-black tracking-tighter flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                    SENTINEL <span className="text-blue-500">PRO</span>
                </h2>
            </div>
            <nav className="flex-1 p-4 space-y-2 mt-4">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                            activeTab === item.id 
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                    >
                        <item.icon size={18} />
                        {item.label}
                    </button>
                ))}
            </nav>
            <div className="p-6 border-t border-slate-800">
                <div className="bg-slate-800 p-4 rounded-2xl text-[10px] font-bold text-slate-500">
                    SRE NODE: CENTRAL-INDIA-01
                </div>
            </div>
        </aside>
    );
};

export default AdminSidebar;