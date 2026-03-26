import React, { useState } from 'react';
import { Trophy, AlertTriangle, Check } from 'lucide-react';

const AIComparison = () => {
    // Model Selection State
    const [selectedModels, setSelectedModels] = useState({
        gpt4: true,
        claude: true,
        gemini: true
    });

    const toggleModel = (model) => {
        setSelectedModels(prev => ({ ...prev, [model]: !prev[model] }));
    };

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-500 pt-10 font-sans">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-[26px] font-bold text-gray-900 tracking-tight">AI Model Comparison</h1>
                <p className="text-[14px] text-gray-500 mt-1">Compare refactoring outputs from different AI models</p>
            </div>

            {/* Model Selection Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                <h2 className="text-[14px] font-bold text-gray-900 mb-1">Select AI Models to Compare</h2>
                <p className="text-[13px] text-gray-500 mb-4">Choose up to 3 models for side-by-side comparison</p>

                <div className="flex flex-wrap gap-3">
                    <button
                        onClick={() => toggleModel('gpt4')}
                        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[13px] font-semibold transition-colors ${selectedModels.gpt4
                                ? 'bg-emerald-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        GPT-4 {selectedModels.gpt4 && <Check size={14} className="ml-1" />}
                    </button>

                    <button
                        onClick={() => toggleModel('claude')}
                        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[13px] font-semibold transition-colors ${selectedModels.claude
                                ? 'bg-orange-400 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        Claude {selectedModels.claude && <Check size={14} className="ml-1" />}
                    </button>

                    <button
                        onClick={() => toggleModel('gemini')}
                        className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[13px] font-semibold transition-colors ${selectedModels.gemini
                                ? 'bg-blue-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        Gemini {selectedModels.gemini && <Check size={14} className="ml-1" />}
                    </button>
                </div>
            </div>

            {/* Model Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

                {/* GPT-4 Card */}
                {selectedModels.gpt4 && (
                    <div className="bg-white rounded-2xl shadow-sm border-2 border-emerald-400/50 p-6 relative">
                        {/* Best Performing Badge */}
                        <div className="absolute top-6 right-6">
                            <Trophy size={20} className="text-orange-400" />
                        </div>

                        <div className="mb-6">
                            <h3 className="text-[16px] font-bold text-gray-900 mb-3">GPT-4</h3>
                            <span className="bg-teal-500 text-white text-[11px] font-bold px-2.5 py-1 rounded">
                                Best Performing
                            </span>
                        </div>

                        {/* Quality Score Progress */}
                        <div className="mb-6">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-[13px] text-gray-500 font-medium">Quality Score</span>
                                <span className="text-[16px] font-bold text-gray-900">8.2/10</span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                                <div className="h-full bg-teal-500 rounded-full w-[82%]"></div>
                            </div>
                        </div>

                        {/* Stats List */}
                        <div className="flex flex-col gap-3 border-t border-gray-100 pt-5">
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Smells Detected</span>
                                <span className="font-bold flex items-center gap-1.5"><AlertTriangle size={14} className="text-yellow-500 stroke-[2.5]" /> 12</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Maintainability</span>
                                <span className="font-bold">8.5</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Reusability</span>
                                <span className="font-bold">8</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Scalability</span>
                                <span className="font-bold">8.1</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Claude Card */}
                {selectedModels.claude && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative">
                        <div className="mb-[42px]">
                            <h3 className="text-[16px] font-bold text-gray-900">Claude</h3>
                        </div>

                        {/* Quality Score Progress */}
                        <div className="mb-6">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-[13px] text-gray-500 font-medium">Quality Score</span>
                                <span className="text-[16px] font-bold text-gray-900">7.8/10</span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                                <div className="h-full bg-teal-500 rounded-full w-[78%]"></div>
                            </div>
                        </div>

                        {/* Stats List */}
                        <div className="flex flex-col gap-3 border-t border-gray-100 pt-5">
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Smells Detected</span>
                                <span className="font-bold flex items-center gap-1.5"><AlertTriangle size={14} className="text-yellow-500 stroke-[2.5]" /> 14</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Maintainability</span>
                                <span className="font-bold">8</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Reusability</span>
                                <span className="font-bold">7.8</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Scalability</span>
                                <span className="font-bold">7.6</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Gemini Card */}
                {selectedModels.gemini && (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 relative">
                        <div className="mb-[42px]">
                            <h3 className="text-[16px] font-bold text-gray-900">Gemini</h3>
                        </div>

                        {/* Quality Score Progress */}
                        <div className="mb-6">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-[13px] text-gray-500 font-medium">Quality Score</span>
                                <span className="text-[16px] font-bold text-gray-900">7.5/10</span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex">
                                <div className="h-full bg-teal-500 rounded-full w-[75%]"></div>
                            </div>
                        </div>

                        {/* Stats List */}
                        <div className="flex flex-col gap-3 border-t border-gray-100 pt-5">
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Smells Detected</span>
                                <span className="font-bold flex items-center gap-1.5"><AlertTriangle size={14} className="text-yellow-500 stroke-[2.5]" /> 16</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Maintainability</span>
                                <span className="font-bold">7.6</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Reusability</span>
                                <span className="font-bold">7.5</span>
                            </div>
                            <div className="flex justify-between items-center text-[13px]">
                                <span className="text-gray-500">Scalability</span>
                                <span className="font-bold">7.4</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Detailed Metrics Comparison Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 overflow-hidden">
                <h2 className="text-[14px] font-bold text-gray-900 mb-6">Detailed Metrics Comparison</h2>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="text-gray-900 text-[12px] font-bold border-b border-gray-100">
                                <th className="px-4 pb-4 w-[25%]">Metric</th>
                                <th className={`px-4 pb-4 text-center ${!selectedModels.gpt4 ? 'hidden' : ''}`}>GPT-4</th>
                                <th className={`px-4 pb-4 text-center ${!selectedModels.claude ? 'hidden' : ''}`}>Claude</th>
                                <th className={`px-4 pb-4 text-center ${!selectedModels.gemini ? 'hidden' : ''}`}>Gemini</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {/* Row 1 */}
                            <tr className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-4 py-5 text-[13px] font-medium text-gray-800">Overall Quality</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-teal-600 ${!selectedModels.gpt4 ? 'hidden' : ''}`}>8.2</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-gray-900 ${!selectedModels.claude ? 'hidden' : ''}`}>7.8</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-gray-900 ${!selectedModels.gemini ? 'hidden' : ''}`}>7.5</td>
                            </tr>

                            {/* Row 2 */}
                            <tr className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-4 py-5 text-[13px] font-medium text-gray-800">Smells Reduced</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-teal-600 ${!selectedModels.gpt4 ? 'hidden' : ''}`}>3</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-gray-900 ${!selectedModels.claude ? 'hidden' : ''}`}>1</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-gray-900 ${!selectedModels.gemini ? 'hidden' : ''}`}>1</td>
                            </tr>

                            {/* Row 3 */}
                            <tr className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-4 py-5 text-[13px] font-medium text-gray-800">Code Organization</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-teal-600 ${!selectedModels.gpt4 ? 'hidden' : ''}`}>Excellent</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-gray-900 ${!selectedModels.claude ? 'hidden' : ''}`}>Good</td>
                                <td className={`px-4 py-5 text-[13px] font-bold text-center text-gray-900 ${!selectedModels.gemini ? 'hidden' : ''}`}>Good</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
};

export default AIComparison;
