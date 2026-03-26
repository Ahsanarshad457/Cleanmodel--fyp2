import React, { useState } from 'react';
import { Settings2 } from 'lucide-react';

const defaultRules = {
    cbo: { low: 3, medium: 6, high: 9 },
    lcom: { low: 0.3, medium: 0.5, high: 0.7 },
    wmc: { low: 5, medium: 15, high: 25 },
    rfc: { low: 12, medium: 20, high: 50 },
    dit: { low: 2, medium: 4, high: 6 },
};

const RuleManagement = () => {
    const [rules, setRules] = useState({ ...defaultRules });

    const handleChange = (metric, level, value) => {
        setRules(prev => ({
            ...prev,
            [metric]: { ...prev[metric], [level]: value }
        }));
    };

    const handleReset = () => setRules({ ...defaultRules });

    const metrics = [
        {
            key: 'cbo',
            label: 'Coupling Between Objects (CBO)',
            description: 'Configure threshold values for smell detection',
        },
        {
            key: 'lcom',
            label: 'Lack of Cohesion (LCOM)',
            description: 'Configure threshold values for smell detection',
        },
        {
            key: 'wmc',
            label: 'Weighted Methods per Class (WMC)',
            description: 'Configure threshold values for smell detection',
        },
        {
            key: 'rfc',
            label: 'Response For a Class (RFC)',
            description: 'Configure threshold values for smell detection',
        },
        {
            key: 'dit',
            label: 'Depth of Inheritance Tree (DIT)',
            description: 'Configure threshold values for smell detection',
        },
    ];

    return (
        <div className="font-sans min-h-screen flex flex-col pb-24">
            <div className="p-8 max-w-[1400px] mx-auto w-full pt-10 flex-1 animate-in fade-in duration-500">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">Rule Management</h1>
                    <p className="text-[14px] text-gray-500 mt-1">Configure detection thresholds for design metrics</p>
                </div>

                {/* Rule Cards */}
                <div className="flex flex-col gap-6">
                    {metrics.map((metric) => (
                        <div key={metric.key} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                            <div className="flex items-center gap-2 mb-1">
                                <Settings2 size={18} className="text-[#203D7A]" strokeWidth={2} />
                                <h2 className="text-[15px] font-bold text-gray-900">{metric.label}</h2>
                            </div>
                            <p className="text-[12px] text-gray-400 mb-7 ml-[26px]">{metric.description}</p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                                {/* Low Threshold */}
                                <div>
                                    <label className="block text-[12px] font-bold text-green-600 mb-2 tracking-wide">
                                        Low Threshold
                                    </label>
                                    <input
                                        type="number"
                                        value={rules[metric.key].low}
                                        onChange={(e) => handleChange(metric.key, 'low', e.target.value)}
                                        className="w-full px-4 py-3 bg-white border-2 border-green-400 rounded-xl text-[14px] font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-green-100 transition-all"
                                    />
                                    <p className="text-[11px] text-gray-400 mt-2">Values below this are considered low risk</p>
                                </div>

                                {/* Medium Threshold */}
                                <div>
                                    <label className="block text-[12px] font-bold text-yellow-600 mb-2 tracking-wide">
                                        Medium Threshold
                                    </label>
                                    <input
                                        type="number"
                                        value={rules[metric.key].medium}
                                        onChange={(e) => handleChange(metric.key, 'medium', e.target.value)}
                                        className="w-full px-4 py-3 bg-white border-2 border-yellow-400 rounded-xl text-[14px] font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-yellow-100 transition-all"
                                    />
                                    <p className="text-[11px] text-gray-400 mt-2">Values between low and high threshold risk</p>
                                </div>

                                {/* High Threshold */}
                                <div>
                                    <label className="block text-[12px] font-bold text-red-500 mb-2 tracking-wide">
                                        High Threshold
                                    </label>
                                    <input
                                        type="number"
                                        value={rules[metric.key].high}
                                        onChange={(e) => handleChange(metric.key, 'high', e.target.value)}
                                        className="w-full px-4 py-3 bg-white border-2 border-red-400 rounded-xl text-[14px] font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-red-100 transition-all"
                                    />
                                    <p className="text-[11px] text-gray-400 mt-2">Values above this are considered high risk</p>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Fixed Bottom Bar */}
            <div className="fixed bottom-0 left-[260px] right-0 bg-white border-t border-gray-100 px-10 py-4 flex justify-end gap-4 shadow-sm z-50">
                <button
                    onClick={handleReset}
                    className="px-6 py-2.5 text-[13px] font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                    Reset to Defaults
                </button>
                <button
                    className="px-6 py-2.5 text-[13px] font-semibold text-white bg-[#203D7A] rounded-xl hover:bg-[#1a2856] transition-colors shadow-sm"
                >
                    Save Configuration
                </button>
            </div>
        </div>
    );
};

export default RuleManagement;
