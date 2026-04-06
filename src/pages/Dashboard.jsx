import React from 'react';
import { MetricsBarChart } from '../components/Charts';
import { Activity, AlertTriangle, Target, TrendingUp, FileText, CheckCircle2, Upload, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const navigate = useNavigate();
    const { isAdmin } = useAuth();

    // Custom Bar Chart Data for Dashboard
    const metricsData = {
        labels: ['Maintainability', 'Reusability', 'Understandability', 'Scalability'],
        datasets: [
            {
                label: 'Quality Score',
                data: [7.2, 6.4, 8.1, 6.0],
                backgroundColor: '#203D7A',
                borderRadius: 4,
            }
        ],
    };

    const recentReports = [
        { name: 'ShoppingCart.puml', date: '2024-01-22', smells: 3 },
        { name: 'UserManagement.puml', date: '2024-01-21', smells: 7 },
        { name: 'PaymentSystem.puml', date: '2024-01-20', smells: 5 },
    ];

    return (
        <div className="p-8 max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500 pt-10">

            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-[28px] font-bold text-gray-900 tracking-tight">Dashboard</h1>
                    <p className="text-[15px] text-gray-500 mt-1">
                        Welcome back! Here's an overview of your UML analysis.
                    </p>
                </div>
                {isAdmin && (
                    <button 
                        onClick={() => navigate('/admin')}
                        className="flex items-center gap-2 bg-[#203D7A] text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:bg-[#1a2856] transition-colors"
                    >
                        <Settings size={18} />
                        Admin Panel
                    </button>
                )}
            </div>

            {/* Top Value Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {/* Card 1 */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <h3 className="text-[13px] font-medium text-gray-500 tracking-wide">UML Status</h3>
                        <Activity size={18} className="text-[#203D7A]" />
                    </div>
                    <div className="mt-4">
                        <h2 className="text-[24px] font-bold text-gray-900 leading-tight">3 Diagrams</h2>
                        <p className="text-[12px] text-gray-400 font-medium mt-1">Ready for analysis</p>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <h3 className="text-[13px] font-medium text-gray-500 tracking-wide">Detected Smells</h3>
                        <AlertTriangle size={18} className="text-yellow-500" />
                    </div>
                    <div className="mt-4">
                        <h2 className="text-[24px] font-bold text-gray-900 leading-tight">15 Issues</h2>
                        <p className="text-[12px] text-gray-400 font-medium mt-1">5 high, 7 medium, 3 low</p>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <h3 className="text-[13px] font-medium text-gray-500 tracking-wide">Quality Score</h3>
                        <Target size={18} className="text-green-500" />
                    </div>
                    <div className="mt-4">
                        <h2 className="text-[24px] font-bold text-gray-900 leading-tight">7.2 / 10</h2>
                        <p className="text-[12px] text-gray-400 font-medium mt-1">Above average</p>
                    </div>
                </div>

                {/* Card 4 */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                        <h3 className="text-[13px] font-medium text-gray-500 tracking-wide">Analyses</h3>
                        <TrendingUp size={18} className="text-green-500" />
                    </div>
                    <div className="mt-4">
                        <h2 className="text-[24px] font-bold text-gray-900 leading-tight">12 Total</h2>
                        <p className="text-[12px] text-gray-400 font-medium mt-1">This month</p>
                    </div>
                </div>

            </div>

            {/* Middle Row */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6">

                {/* Left: Bar Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[16px] font-semibold text-gray-900">Quality Attributes</h2>
                        <p className="text-[13px] text-gray-500 mt-1.5">Overall quality metrics from recent analyses</p>
                    </div>
                    <div className="flex-1 min-h-[260px] relative w-full pt-4">
                        <MetricsBarChart data={metricsData} />
                    </div>
                </div>

                {/* Right: Recent Reports */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[16px] font-semibold text-gray-900">Recent Reports</h2>
                        <p className="text-[13px] text-gray-500 mt-1.5">Your latest UML analysis reports</p>
                    </div>
                    <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
                        {recentReports.map((report, index) => (
                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 bg-white shadow-sm border border-gray-200 rounded-lg flex items-center justify-center text-[#203D7A]">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-[14px] font-semibold text-gray-900">{report.name}</h3>
                                        <p className="text-[12px] text-gray-500 mt-0.5">{report.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-1.5 text-yellow-600 background bg-yellow-50 px-2.5 py-1 rounded text-xs font-bold">
                                        <AlertTriangle size={14} /> {report.smells}
                                    </div>
                                    <CheckCircle2 size={18} className="text-green-500" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Upload Banner */}
            <div className="bg-gradient-to-r from-[#203D7A] to-[#148983] rounded-2xl shadow-md p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
                <div className="z-10">
                    <h2 className="text-[20px] font-semibold text-white tracking-wide">Ready to Analyze a New UML Diagram?</h2>
                    <p className="text-[14px] text-white/80 mt-2 font-light">Upload your PlantUML, Mermaid, or image files to get started</p>
                    <button
                        onClick={() => navigate('/upload')}
                        className="mt-6 inline-flex items-center gap-2 bg-white text-[#203D7A] font-semibold px-6 py-3 rounded-lg text-[14px] hover:bg-gray-50 transition-colors shadow-sm active:scale-95"
                    >
                        <Upload size={18} />
                        Upload UML Diagram
                    </button>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
