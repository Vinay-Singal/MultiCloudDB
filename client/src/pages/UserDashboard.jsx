import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
    CloudOff, ShieldCheck, Database, HardDrive, Plus, X, 
    UploadCloud, Trash2, Activity, PieChart as PieIcon, 
    RefreshCw, AlertTriangle, CheckCircle 
} from 'lucide-react';

const UserDashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [awsDown, setAwsDown] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deleteId, setDeleteId] = useState(null); // Kis file ko delete karna hai
    
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [file, setFile] = useState(null);

    const user = JSON.parse(localStorage.getItem('user'));

    const fetchTasks = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/tasks/my-tasks/${user?.id}`);
            setTasks(res.data);
        } catch (err) {
            console.error(err);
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
            setShowModal(false);
            setTitle(''); setDescription(''); setFile(null);
            fetchTasks();
        } catch (err) {
            alert("Upload Error");
        } finally {
            setLoading(false);
        }
    };

    // Naya Delete Function jo platform ke hisab se call hoga
    const executeDelete = async (platform) => {
        try {
            await axios.delete(`http://localhost:5000/api/tasks/${deleteId}?platform=${platform}`);
            setDeleteId(null); // Toast band karo
            fetchTasks(); // List refresh karo
        } catch (err) {
            alert("Delete failed on " + platform);
        }
    };

    const syncedCount = tasks.filter(t => t.sync_status === 'Synced').length;
    const pendingCount = tasks.filter(t => t.sync_status === 'Pending').length;

    return (
        <div className="p-6 bg-slate-50 min-h-screen relative">
            <div className="max-w-[1400px] mx-auto">
                
                {/* DELETE CONFIRMATION TOAST (Custom Popup) */}
                {deleteId && (
                    <div className="fixed top-10 left-1/2 -translate-x-1/2 z-[100] bg-white border-2 border-red-500 p-6 rounded-2xl shadow-2xl w-full max-w-lg animate-bounce-limited">
                        <div className="flex items-center gap-3 mb-4 text-red-600 font-bold text-lg">
                            <AlertTriangle /> <span>Confirm Deletion Strategy</span>
                        </div>
                        <p className="text-gray-600 mb-6 text-sm">Where do you want to remove this resource from? Selecting 'All' will also delete the record from Database.</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            <button onClick={() => executeDelete('all')} className="bg-red-600 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-red-700">All Platforms</button>
                            <button onClick={() => executeDelete('aws')} className="bg-orange-500 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-orange-600">Only AWS</button>
                            <button onClick={() => executeDelete('azure')} className="bg-blue-500 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-blue-600">Only Azure</button>
                            <button onClick={() => setDeleteId(null)} className="bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-xs font-bold">Cancel</button>
                        </div>
                    </div>
                )}

                {/* TOP BAR */}
                <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight italic">CLOUD SENTINEL <span className="text-blue-600 text-sm font-bold ml-2 px-2 py-1 bg-blue-50 rounded">v2.0</span></h1>
                        <p className="text-slate-500 text-xs font-medium">Multi-Cloud Storage & Recovery Dashboard</p>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={fetchTasks} className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition"><RefreshCw size={20}/></button>
                        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-md font-bold text-sm">
                            <Plus size={18}/> New Deployment
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 space-y-6">
                        {/* Failover Status Card */}
                        <div className={`p-5 rounded-2xl flex justify-between items-center border-l-[12px] shadow-sm ${awsDown ? 'bg-red-50 border-red-500' : 'bg-emerald-50 border-emerald-500'}`}>
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-full ${awsDown ? 'bg-red-200 text-red-700' : 'bg-emerald-200 text-emerald-700'}`}>
                                    {awsDown ? <CloudOff size={28}/> : <ShieldCheck size={28}/>}
                                </div>
                                <div>
                                    <h2 className="font-extrabold text-slate-800 uppercase text-sm">{awsDown ? "AWS Region: Down" : "AWS Region: Active"}</h2>
                                    <p className="text-xs font-medium text-slate-600">Traffic Route: <span className="font-bold underline">{awsDown ? "AZURE CLOUD" : "AWS CLOUD"}</span></p>
                                </div>
                            </div>
                            <button onClick={() => setAwsDown(!awsDown)} className={`px-4 py-2 rounded-lg font-black text-[10px] text-white ${awsDown ? 'bg-emerald-600' : 'bg-red-600'}`}>
                                {awsDown ? "Restore AWS" : "Simulate Outage"}
                            </button>
                        </div>

                        {/* Projects Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {tasks.map(task => (
                                <div key={task._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-all group overflow-hidden">
                                    <div className={`h-1.5 w-full ${task.sync_status === 'Synced' ? 'bg-emerald-500' : 'bg-amber-400'}`}></div>
                                    <div className="p-5">
                                        <div className="flex justify-between items-start mb-3">
                                            <h3 className="font-bold text-slate-800 text-lg leading-tight">{task.title}</h3>
                                            <button onClick={() => setDeleteId(task._id)} className="text-slate-300 hover:text-red-500 transition-colors p-1">
                                                <Trash2 size={18}/>
                                            </button>
                                        </div>
                                        <p className="text-slate-500 text-xs mb-5 line-clamp-2">{task.description}</p>
                                        <div className="space-y-2">
                                            <div className={`flex items-center gap-3 p-2 rounded-lg border ${awsDown ? 'opacity-30' : 'bg-orange-50 border-orange-100 text-orange-700'}`}>
                                                <HardDrive size={14}/>
                                                <span className="text-[10px] font-bold truncate">AWS S3 BUCKET</span>
                                                {task.aws_url && <CheckCircle size={12} className="ml-auto" />}
                                            </div>
                                            <div className={`flex items-center gap-3 p-2 rounded-lg border ${awsDown ? 'bg-blue-600 text-white' : 'bg-blue-50 border-blue-100 text-blue-700'}`}>
                                                <Database size={14}/>
                                                <span className="text-[10px] font-bold truncate uppercase">{task.sync_status === 'Synced' ? 'Azure Replicated' : 'Syncing...'}</span>
                                                {task.sync_status === 'Synced' && <CheckCircle size={12} className="ml-auto" />}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Statistics */}
                     {/* RIGHT COLUMN: Statistics (4 Units) */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <h3 className="text-sm font-black text-slate-800 mb-4 flex items-center gap-2">
                                <Activity size={18} className="text-blue-600"/> LIVE CLOUD METRICS
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                                    <span className="text-xs font-bold text-slate-600">Total Assets</span>
                                    <span className="text-lg font-black text-blue-600">{tasks.length}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                                    <span className="text-xs font-bold text-emerald-700">Healthy (Synced)</span>
                                    <span className="text-lg font-black text-emerald-600">{syncedCount}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-amber-50 rounded-xl border border-amber-100">
                                    <span className="text-xs font-bold text-amber-700">Pending Sync</span>
                                    <span className="text-lg font-black text-amber-600">{pendingCount}</span>
                                </div>
                            </div>
                            

                            {/* Tiny Visual Chart Simulation */}
                            {/* Visual Progress Chart */}
                            <div className="mt-8">
                                <p className="text-[10px] font-black text-slate-400 uppercase mb-3">Sync Consistency</p>
                                <div className="flex h-4 w-full rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                                    <div style={{width: `${(syncedCount/tasks.length)*100}%`}} className="bg-emerald-500 h-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                                    <div style={{width: `${(pendingCount/tasks.length)*100}%`}} className="bg-amber-400 h-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)]"></div>
                                </div>
                                <div className="flex justify-between mt-3 text-[10px] font-bold text-slate-500">
                                    <span className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-500 rounded-full"></div> REPLICATED</span>
                                    <span className="flex items-center gap-1"><div className="w-2 h-2 bg-amber-400 rounded-full"></div> PENDING</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-4 flex flex-col md:flex-row gap-6">
                            <div className="flex-1 bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg">
                                <PieIcon size={32} className="mb-4 opacity-50"/>
                                <h3 className="font-bold text-lg mb-2">DR Strategy</h3>
                                <p className="text-xs text-blue-100 leading-relaxed">
                                    Your data is being asynchronously replicated across US-East (AWS) and North Europe (Azure). RTO is currently estimated at <b>0.4ms</b>.
                                </p>
                            </div>
                            <div className="flex-1 bg-slate-900 text-white p-5 rounded-2xl shadow-xl">

                                <h3 className="font-bold text-sm mb-3">Security Policy</h3>

                                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                                    Automatic replication is active. All data deleted from primary is retained on secondary for 30 days unless 'Delete All' is selected.
                                </p>

                                <div className="text-[10px] font-bold bg-blue-600/30 text-blue-300 px-2 py-1 rounded inline-block border border-blue-500">
                                    ENCRYPTION: AES-256
                            </div>

                        </div>
                        </div>
                        
                    </div>
                </div>
            </div>

            {/* UPLOAD MODAL */}
            {showModal && (
                <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-[35px] w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                            <h2 className="text-xl font-black text-slate-800 tracking-tight">NEW DEPLOYMENT</h2>
                            <button onClick={() => setShowModal(false)} className="bg-slate-200 p-1 rounded-full text-slate-500 hover:text-red-500 transition-colors"><X size={20}/></button>
                        </div>
                        <form onSubmit={handleUpload} className="p-8 space-y-5">
                            <input required type="text" placeholder="Deployment Title" className="w-full border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-blue-500 transition-all text-sm" value={title} onChange={e => setTitle(e.target.value)} />
                            <textarea placeholder="Write description..." className="w-full border-2 border-slate-100 rounded-xl p-3 outline-none focus:border-blue-500 transition-all text-sm h-24" value={description} onChange={e => setDescription(e.target.value)} />
                            <div className="border-2 border-dashed border-blue-100 rounded-2xl p-8 text-center hover:bg-blue-50 transition cursor-pointer relative group">
                                <UploadCloud className="mx-auto text-blue-400 mb-2 group-hover:scale-110 transition-transform" size={40}/>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Select File for Cloud Sync</p>
                                <input required type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setFile(e.target.files[0])} />
                                {file && <p className="mt-2 text-xs font-bold text-emerald-600">ATTACHED: {file.name}</p>}
                            </div>
                            <button disabled={loading} className={`w-full py-4 rounded-xl font-black text-sm text-white tracking-widest transition-all ${loading ? 'bg-slate-400' : 'bg-blue-600 hover:bg-blue-700 shadow-xl'}`}>
                                {loading ? "CONNECTING TO NODES..." : "START REPLICATION"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserDashboard;