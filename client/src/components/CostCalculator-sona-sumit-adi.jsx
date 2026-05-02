import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calculator, HardDrive, Percent } from 'lucide-react';

const CostCalculator = () => {
    const [servers, setServers] = useState(5);
    const [storageTB, setStorageTB] = useState(2);
    const [electricity, setElectricity] = useState(5000);
    const [maintenance, setMaintenance] = useState(3000);
    const [calculatedData, setCalculatedData] = useState(null);

    const handleCalculation = (e) => {
        e.preventDefault();

        // 1 TB = 1024 GB
        const storageGB = storageTB * 1024;

        // AWS S3 cost: $0.023 / GB / month (Converted to yearly and approximate currency)
        const awsYearly = storageGB * 0.023 * 12 * 83; // 83 INR/USD approx for modeling, or keep it in dollars
        
        // Azure cost: $0.018 / GB / month
        const azureYearly = storageGB * 0.018 * 12 * 83;

        // On-Premise Cost Formula
        const onPremYearly = (servers * 5000 * 12) + (electricity * 12) + (maintenance * 12);

        const totalSavings = onPremYearly - awsYearly;
        const percentSavings = ((totalSavings / onPremYearly) * 100).toFixed(1);

        setCalculatedData({
            onPrem: onPremYearly.toFixed(2),
            aws: awsYearly.toFixed(2),
            azure: azureYearly.toFixed(2),
            savings: totalSavings.toFixed(2),
            percent: percentSavings
        });
    };

    const chartData = calculatedData ? [
        { name: 'On-Premise', Cost: parseFloat(calculatedData.onPrem) },
        { name: 'AWS S3', Cost: parseFloat(calculatedData.aws) },
        { name: 'Azure Blob', Cost: parseFloat(calculatedData.azure) }
    ] : [];

    return (
        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm max-w-6xl mx-auto mt-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
                <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 animate-pulse">
                    <Calculator size={28} />
                </div>
                <div>
                    <h3 className="font-black text-slate-800 tracking-widest text-sm uppercase">Cost Calculator Module</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Primary vs Cloud Data Expense Estimator</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Input Form */}
                <form onSubmit={handleCalculation} className="space-y-6">
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Number of Servers</label>
                        <input 
                            type="number" 
                            className="w-full p-4 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700 focus:ring-4 focus:ring-blue-100"
                            value={servers} 
                            onChange={(e) => setServers(Number(e.target.value))} 
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Storage Required (TB)</label>
                        <input 
                            type="number" 
                            className="w-full p-4 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700 focus:ring-4 focus:ring-blue-100"
                            value={storageTB} 
                            onChange={(e) => setStorageTB(Number(e.target.value))} 
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Monthly Electricity Cost (₹)</label>
                        <input 
                            type="number" 
                            className="w-full p-4 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700 focus:ring-4 focus:ring-blue-100"
                            value={electricity} 
                            onChange={(e) => setElectricity(Number(e.target.value))} 
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Staff Maintenance Cost (Monthly, ₹)</label>
                        <input 
                            type="number" 
                            className="w-full p-4 border-2 border-slate-100 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700 focus:ring-4 focus:ring-blue-100"
                            value={maintenance} 
                            onChange={(e) => setMaintenance(Number(e.target.value))} 
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 py-4 rounded-2xl text-white font-black text-xs tracking-widest uppercase shadow-xl hover:bg-blue-700 transition-all hover:scale-[1.02] active:scale-95 duration-200">
                        Compute Estimate
                    </button>
                </form>

                {/* Calculation Output & Chart */}
                <div className="flex flex-col justify-between">
                    {calculatedData ? (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-6 duration-700">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:shadow-sm transition">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">On-Premise (Yearly)</span>
                                    <p className="text-xl font-black text-slate-800 mt-1">₹ {calculatedData.onPrem}</p>
                                </div>
                                <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 hover:shadow-sm transition">
                                    <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider">Cloud (AWS S3)</span>
                                    <p className="text-xl font-black text-emerald-600 mt-1">₹ {calculatedData.aws}</p>
                                </div>
                            </div>

                            <div className="bg-blue-950 p-6 rounded-3xl text-white flex justify-between items-center shadow-inner hover:shadow-blue-900/40 transition-all duration-300">
                                <div>
                                    <span className="text-[9px] font-black tracking-widest text-blue-400 uppercase">Estimated Savings</span>
                                    <p className="text-2xl font-black mt-1 animate-pulse">₹ {calculatedData.savings}</p>
                                </div>
                                <div className="flex items-center gap-2 bg-blue-600 p-3 rounded-2xl text-xs font-black">
                                    <Percent size={14}/> {calculatedData.percent}%
                                </div>
                            </div>

                            {/* Chart */}
                            <div className="h-[180px] mt-6">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" tick={{fontSize: 10, fontWeight: 'bold'}} />
                                        <YAxis tick={{fontSize: 9}} />
                                        <Tooltip />
                                        <Bar dataKey="Cost" fill="#3b82f6" radius={[8, 8, 0, 0]} className="transition-all duration-500 fill-blue-500 hover:fill-blue-600" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 p-8 text-center hover:border-blue-400/30 hover:bg-slate-50/50 transition-all">
                            <HardDrive size={40} className="mb-4 text-blue-300 animate-bounce" />
                            <span className="text-xs font-bold uppercase tracking-widest">No Computations Run Yet</span>
                            <p className="text-[9px] mt-2 max-w-[250px]">Enter infrastructure metrics on the left to initialize cost comparison models.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CostCalculator;