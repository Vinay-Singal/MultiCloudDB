import { useState, useEffect } from 'react';
import axios from 'axios';
import { CloudOff, ShieldCheck, Database, HardDrive, Plus, X, UploadCloud } from 'lucide-react';

const UserDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [awsDown, setAwsDown] = useState(false);
    const [showModal, setShowModal] = useState(false); // Modal state
    const [loading, setLoading] = useState(false);
    
    // Form States
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);

    const user = JSON.parse(localStorage.getItem('user'));

    const fetchTasks = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/tasks/my-tasks/${user?.id}`);
            setTasks(res.data);
        } catch (err) {
            console.error("Error fetching tasks:", err);
        }
    };

    useEffect(() => {
        fetchTasks();
        const interval = setInterval(fetchTasks, 15000);
        return () => clearInterval(interval);
    }, []);

    const handleUpload = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('file', file);
        formData.append('userId', user.id);

        try {
            await axios.post('http://localhost:5000/api/tasks/add', formData);
            alert("Uploaded to AWS! Azure sync started (1 min delay).");
            setShowModal(false);
            setTitle(''); setDescription(''); setFile(null);
            fetchTasks();
        } catch (err) {
            alert("Upload failed. Check server console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto">
            {/* Header with Add Button */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-800">My Multi-Cloud Projects</h1>
                <button 
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-lg"
                >
                    <Plus size={20}/> New Deployment
                </button>
            </div>

            {/* Failover Switch Section */}
            <div className={`mb-6 p-4 rounded-lg flex justify-between items-center ${awsDown ? 'bg-red-100 border-red-500' : 'bg-green-100 border-green-500'} border-l-8 shadow-md`}>
                <div>
                    <h2 className="font-bold text-lg flex items-center gap-2">
                        {awsDown ? <CloudOff className="text-red-600"/> : <ShieldCheck className="text-green-600"/>}
                        System Status: {awsDown ? "AWS REGION DOWN" : "All Systems Operational"}
                    </h2>
                    <p className="text-sm text-gray-600">Active Source: <b>{awsDown ? "Azure Secondary" : "AWS Primary"}</b></p>
                </div>
                <button onClick={() => setAwsDown(!awsDown)} className={`px-4 py-2 rounded font-bold text-white ${awsDown ? 'bg-green-600' : 'bg-red-600'}`}>
                    {awsDown ? "Restore AWS" : "Simulate AWS Failure"}
                </button>
            </div>

            {/* Tasks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map(task => (
                    <div key={task._id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
                        <div className="p-5">
                            <h3 className="text-xl font-bold mb-2">{task.title}</h3>
                            <p className="text-gray-500 text-sm mb-4">{task.description}</p>
                            
                            <div className="space-y-3">
                                <div className={`flex items-center gap-2 p-2 rounded ${awsDown ? 'opacity-30' : 'bg-orange-50 text-orange-700'}`}>
                                    <HardDrive size={18}/>
                                    <a href={task.aws_url} target="_blank" className="text-xs truncate font-medium underline">AWS S3 Primary</a>
                                </div>

                                <div className={`flex items-center gap-2 p-2 rounded ${awsDown ? 'bg-blue-600 text-white animate-pulse' : 'bg-blue-50 text-blue-700'}`}>
                                    <Database size={18}/>
                                    {task.sync_status === 'Synced' ? (
                                        <a href={task.azure_url} target="_blank" className="text-xs truncate font-medium underline text-blue-900">Azure Secondary</a>
                                    ) : (
                                        <span className="text-xs italic font-bold">Syncing to Azure...</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* --- UPLOAD MODAL --- */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                            <h2 className="text-xl font-bold text-slate-800">Deploy New Resource</h2>
                            <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-red-500"><X/></button>
                        </div>
                        
                        <form onSubmit={handleUpload} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold mb-1 text-gray-700">Project Title</label>
                                <input required type="text" className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500" 
                                    placeholder="e.g., Enterprise DB Backup" value={title} onChange={e => setTitle(e.target.value)} />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-1 text-gray-700">Resource Description</label>
                                <textarea className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500" 
                                    placeholder="Enter details..." value={description} onChange={e => setDescription(e.target.value)} />
                            </div>

                            <div className="border-2 border-dashed border-blue-200 rounded-xl p-6 text-center hover:bg-blue-50 transition cursor-pointer relative">
                                <UploadCloud className="mx-auto text-blue-500 mb-2" size={32}/>
                                <p className="text-xs text-gray-500">Click to upload file for Replication</p>
                                <input required type="file" className="absolute inset-0 opacity-0 cursor-pointer" 
                                    onChange={e => setFile(e.target.files[0])} />
                                {file && <p className="mt-2 text-xs font-bold text-green-600">Selected: {file.name}</p>}
                            </div>

                            <button 
                                type="submit" 
                                disabled={loading}
                                className={`w-full py-3 rounded-lg font-bold text-white transition shadow-lg ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {loading ? "Initializing Cloud Upload..." : "Start Primary Deployment (AWS)"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDashboard;