import { Link, useNavigate } from 'react-router-dom';
import { Cloud, Shield, LogOut, Calculator } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <nav className="bg-slate-900 text-white p-4 shadow-xl flex justify-between items-center border-b border-slate-800">
      <div className="flex items-center gap-2 font-black text-xl tracking-tight">
        <Cloud className="text-blue-500 animate-pulse" />
        <span>MultiCloud <span className="text-blue-500">DR</span></span>
      </div>
      
      <div className="flex gap-8 items-center text-xs font-black tracking-widest uppercase">
        <Link 
          title="User Panel" 
          to="/dashboard" 
          className="hover:text-blue-400 transition-colors flex items-center gap-2"
        >
          <Shield size={16}/> <span>Dashboard</span>
        </Link>
        
        {/* Cost Calculator Link */}
        <Link 
          title="Cost Calculator" 
          to="/calculator" 
          className="hover:text-blue-400 transition-colors flex items-center gap-2"
        >
          <Calculator size={16}/> <span>Calculator</span>
        </Link>

        {user?.role === 'admin' && (
          <Link 
            to="/admin" 
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all shadow-xl"
          >
            Admin Console
          </Link>
        )}

        {user && (
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-1.5 text-red-400 hover:text-red-300 transition-colors"
          >
            <LogOut size={16} /> <span>Exit</span>
          </button>
        )}
      </div>
    </nav>
  );
};
export default Navbar;