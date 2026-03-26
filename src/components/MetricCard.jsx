import React from 'react';

const MetricCard = ({ title, value, status, icon }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Good':
                return 'text-green-600 bg-green-100';
            case 'Average':
                return 'text-yellow-600 bg-yellow-100';
            case 'Poor':
                return 'text-red-600 bg-red-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col transition-shadow hover:shadow-md">
            <div className="flex items-center justify-between">
                <h3 className="text-gray-500 font-medium text-sm uppercase tracking-wide">{title}</h3>
                <div className="text-blue-500 p-2 bg-blue-50 rounded-lg">
                    {icon}
                </div>
            </div>
            <div className="mt-4 flex items-end justify-between">
                <div>
                    <span className="text-3xl font-bold text-gray-900">{value}</span>
                    <span className="text-gray-500 text-sm ml-1">%</span>
                </div>
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(status)}`}>
                    {status}
                </span>
            </div>
        </div>
    );
};

export default MetricCard;
