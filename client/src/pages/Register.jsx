import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserPlus, Mail, Lock, User } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/register', formData);
            alert("Registration Successful! Now Login.");
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.error || "Registration Failed");
        }
    };

    return (
        <div className="h-[90vh] flex items-center justify-center bg-slate-100">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-[400px] border-t-4 border-green-500">
                <div className="text-center mb-8">
                    <UserPlus className="mx-auto text-green-500 mb-2" size={40} />
                    <h1 className="text-2xl font-bold">Create Account</h1>
                    <p className="text-gray-500 text-sm">Join the Multi-Cloud DR Network</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input type="text" placeholder="Full Name" required className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" 
                        onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input type="email" placeholder="Email Address" required className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" 
                        onChange={(e) => setFormData({...formData, email: e.target.value})} />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input type="password" placeholder="Password" required className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none" 
                        onChange={(e) => setFormData({...formData, password: e.target.value})} />
                    </div>
                    
                    <select className="w-full p-2 border rounded-lg outline-none" onChange={(e) => setFormData({...formData, role: e.target.value})}>
                        <option value="user">Standard User</option>
                        <option value="admin">System Admin</option>
                    </select>

                    <button type="submit" className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg">
                        Register System
                    </button>
                </form>
                
                <p className="mt-6 text-sm text-center text-gray-600">
                    Already have an account? <Link to="/" className="text-blue-600 font-bold">Login here</Link>
                </p>
            </div>
        </div>
    );
};
export default Register;