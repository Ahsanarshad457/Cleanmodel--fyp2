import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';

const Metrics = () => {
    const [filter, setFilter] = useState('All Classes');

    const metricsData = [
        { id: 1, class: 'ShoppingCart', cbo: 8, lcom: 0.65, wmc: 15, rfc: 22, dit: 1, risk: 'high' },
        { id: 2, class: 'Product', cbo: 3, lcom: 0.25, wmc: 5, rfc: 8, dit: 1, risk: 'low' },
        { id: 3, class: 'Payment', cbo: 5, lcom: 0.45, wmc: 9, rfc: 14, dit: 1, risk: 'medium' },
        { id: 4, class: 'User', cbo: 4, lcom: 0.35, wmc: 7, rfc: 11, dit: 1, risk: 'medium' },
        { id: 5, class: 'Order', cbo: 6, lcom: 0.55, wmc: 12, rfc: 18, dit: 1, risk: 'high' },
    ];

    // Colors based on risk level for table cells
    const getRiskColor = (value, thresholds) => {
        if (value >= thresholds.high) return 'text-[#ef4444]'; // Red
        if (value >= thresholds.medium) return 'text-[#f59e0b]'; // Yellow
        return 'text-[#10b981]'; // Green
    };

    // Specific thresholds for each metric based on the design
    const thresholds = {
        cbo: { high: 9, medium: 6 },
        lcom: { high: 0.7, medium: 0.5 },
        wmc: { high: 25, medium: 15 },
        rfc: { high: 50, medium: 20 },
        dit: { high: 6, medium: 4 },
    };

    const getRiskBadge = (risk) => {
        switch (risk) {
            case 'high':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-red-50 text-red-600 border border-red-100 text-[12px] font-semibold w-[80px] justify-center">
                        <AlertCircle size={14} /> high
                    </span>
                );
            case 'medium':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-yellow-50 text-yellow-600 border border-yellow-100 text-[12px] font-semibold w-[80px] justify-center">
                        <AlertTriangle size={14} /> medium
                    </span>
                );
            case 'low':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-green-50 text-green-600 border border-green-100 text-[12px] font-semibold w-[80px] justify-center">
                        <CheckCircle2 size={14} /> low
                    </span>
                );
            default:
                return null;
        }
    };

    const filteredData = filter === 'All Classes'
        ? metricsData
        : metricsData.filter(item => {
            if (filter === 'High Risk') return item.risk === 'high';
            if (filter === 'Medium Risk') return item.risk === 'medium';
            if (filter === 'Low Risk') return item.risk === 'low';
            return true;
        });

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Design Metrics</h1>
                <p className="text-[14px] text-gray-500 mt-1">Analyze metrics per class with threshold indicators</p>
            </div>

            {/* Filter Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h3 className="text-[14px] font-semibold text-gray-900 mb-4 tracking-tight">Filter by Risk Level</h3>
                <div className="flex flex-wrap gap-3">
                    {['All Classes', 'High Risk', 'Medium Risk', 'Low Risk'].map((level) => (
                        <button
                            key={level}
                            onClick={() => setFilter(level)}
                            className={`px-6 py-2 text-[14px] font-semibold rounded-lg transition-colors border ${filter === level
                                    ? 'bg-[#203D7A] text-white border-[#203D7A]'
                                    : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                                }`}
                        >
                            {level}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col xl:flex-row gap-6">

                {/* Left: Metrics Table */}
                <div className="flex-[2] bg-white rounded-2xl shadow-sm border border-gray-100 p-6 overflow-hidden flex flex-col">
                    <div className="mb-6">
                        <h2 className="text-[16px] font-bold text-gray-900">Metrics Table</h2>
                        <p className="text-[14px] text-gray-500 mt-1">Click on a class for detailed metric explanations</p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                            <thead>
                                <tr className="text-gray-900 text-[13px] font-bold">
                                    <th className="px-4 pb-4 border-b border-gray-100">Class</th>
                                    <th className="px-4 pb-4 border-b border-gray-100">CBO</th>
                                    <th className="px-4 pb-4 border-b border-gray-100">LCOM</th>
                                    <th className="px-4 pb-4 border-b border-gray-100">WMC</th>
                                    <th className="px-4 pb-4 border-b border-gray-100">RFC</th>
                                    <th className="px-4 pb-4 border-b border-gray-100">DIT</th>
                                    <th className="px-4 pb-4 border-b border-gray-100">Risk</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredData.map((row) => (
                                    <tr key={row.id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-4 py-4 text-[14px] font-semibold text-gray-900">{row.class}</td>
                                        <td className={`px-4 py-4 text-[14px] font-bold ${getRiskColor(row.cbo, thresholds.cbo)}`}>{row.cbo}</td>
                                        <td className={`px-4 py-4 text-[14px] font-bold ${getRiskColor(row.lcom, thresholds.lcom)}`}>{row.lcom}</td>
                                        <td className={`px-4 py-4 text-[14px] font-bold ${getRiskColor(row.wmc, thresholds.wmc)}`}>{row.wmc}</td>
                                        <td className={`px-4 py-4 text-[14px] font-bold ${getRiskColor(row.rfc, thresholds.rfc)}`}>{row.rfc}</td>
                                        <td className={`px-4 py-4 text-[14px] font-bold ${getRiskColor(row.dit, thresholds.dit)}`}>{row.dit}</td>
                                        <td className="px-4 py-4">
                                            {getRiskBadge(row.risk)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right: Explanations */}
                <div className="flex-[1] bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col gap-4">
                    <div className="mb-2">
                        <h2 className="text-[16px] font-bold text-gray-900">Metric Explanations</h2>
                        <p className="text-[14px] text-gray-500 mt-1">Understanding design metrics</p>
                    </div>

                    <div className="flex flex-col gap-3">

                        <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-100">
                            <h4 className="text-[14px] font-bold text-gray-900 leading-none mb-2">Coupling Between Objects</h4>
                            <p className="text-[12px] text-gray-600 mb-2">Number of classes coupled to a given class</p>
                            <div className="flex gap-4 text-[11px] font-semibold">
                                <span className="text-green-600">Low: &lt;6</span>
                                <span className="text-yellow-600">Med: 6-9</span>
                                <span className="text-red-600">High: &gt;9</span>
                            </div>
                        </div>

                        <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-100">
                            <h4 className="text-[14px] font-bold text-gray-900 leading-none mb-2">Lack of Cohesion in Methods</h4>
                            <p className="text-[12px] text-gray-600 mb-2">Measures how methods in a class are related to each other</p>
                            <div className="flex gap-4 text-[11px] font-semibold">
                                <span className="text-green-600">Low: &lt;0.5</span>
                                <span className="text-yellow-600">Med: 0.5-0.7</span>
                                <span className="text-red-600">High: &gt;0.7</span>
                            </div>
                        </div>

                        <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-100">
                            <h4 className="text-[14px] font-bold text-gray-900 leading-none mb-2">Weighted Methods per Class</h4>
                            <p className="text-[12px] text-gray-600 mb-2">Sum of complexities of all methods in a class</p>
                            <div className="flex gap-4 text-[11px] font-semibold">
                                <span className="text-green-600">Low: &lt;15</span>
                                <span className="text-yellow-600">Med: 15-25</span>
                                <span className="text-red-600">High: &gt;25</span>
                            </div>
                        </div>

                        <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-100">
                            <h4 className="text-[14px] font-bold text-gray-900 leading-none mb-2">Response For a Class</h4>
                            <p className="text-[12px] text-gray-600 mb-2">Number of methods that can be executed in response to a message</p>
                            <div className="flex gap-4 text-[11px] font-semibold">
                                <span className="text-green-600">Low: &lt;20</span>
                                <span className="text-yellow-600">Med: 20-50</span>
                                <span className="text-red-600">High: &gt;50</span>
                            </div>
                        </div>

                        <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-100">
                            <h4 className="text-[14px] font-bold text-gray-900 leading-none mb-2">Depth of Inheritance Tree</h4>
                            <p className="text-[12px] text-gray-600 mb-2">Maximum length from the class to the root of the tree</p>
                            <div className="flex gap-4 text-[11px] font-semibold">
                                <span className="text-green-600">Low: &lt;4</span>
                                <span className="text-yellow-600">Med: 4-6</span>
                                <span className="text-red-600">High: &gt;6</span>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Metrics;
