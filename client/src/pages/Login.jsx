import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Lock, Mail, Server } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/login', { email, password });
            localStorage.setItem('user', JSON.stringify(res.data));
            
            if (res.data.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (err) {
            alert(err.response?.data?.error || "Login Failed");
        }
    };

    return (
        <div className="h-[90vh] flex items-center justify-center bg-slate-100">
            <div className="bg-white p-10 rounded-2xl shadow-2xl w-96 text-center border-t-4 border-blue-600">
                <Server className="mx-auto text-blue-600 mb-4" size={48} />
                <h1 className="text-2xl font-bold mb-2">Cloud Sentinel</h1>
                <p className="text-gray-500 mb-8 text-sm">Multi-Cloud Data Replication System</p>
                
                <form onSubmit={handleLogin} className="space-y-4 text-left">
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input 
                            type="email" 
                            placeholder="Email Address" 
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                        Sign In
                    </button>
                </form>

                <p className="mt-6 text-sm text-gray-600">
                    Don't have an account? <Link to="/register" className="text-blue-600 font-bold">Register Now</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;