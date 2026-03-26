import React from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

const SmellCard = ({ smellName, severity, location, description }) => {
    const getSeverityStyles = (severity) => {
        switch (severity.toLowerCase()) {
            case 'high':
                return {
                    icon: <AlertCircle className="text-red-500" size={24} />,
                    border: 'border-red-200',
                    bg: 'bg-red-50',
                    text: 'text-red-700',
                    badge: 'bg-red-100 text-red-800'
                };
            case 'medium':
                return {
                    icon: <AlertTriangle className="text-yellow-500" size={24} />,
                    border: 'border-yellow-200',
                    bg: 'bg-yellow-50',
                    text: 'text-yellow-700',
                    badge: 'bg-yellow-100 text-yellow-800'
                };
            case 'low':
                return {
                    icon: <Info className="text-blue-500" size={24} />,
                    border: 'border-blue-200',
                    bg: 'bg-blue-50',
                    text: 'text-blue-700',
                    badge: 'bg-blue-100 text-blue-800'
                };
            default:
                return {
                    icon: <Info className="text-gray-500" size={24} />,
                    border: 'border-gray-200',
                    bg: 'bg-gray-50',
                    text: 'text-gray-700',
                    badge: 'bg-gray-100 text-gray-800'
                };
        }
    };

    const styles = getSeverityStyles(severity);

    return (
        <div className={`p-5 rounded-xl border ${styles.border} ${styles.bg} transition-shadow hover:shadow-md h-full flex flex-col`}>
            <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                        {styles.icon}
                    </div>
                    <div>
                        <h4 className={`font-semibold text-lg ${styles.text}`}>{smellName}</h4>
                        <span className="text-sm font-medium text-gray-600 block mt-0.5">Location: <span className="text-gray-900">{location}</span></span>
                    </div>
                </div>
                <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${styles.badge} uppercase tracking-wider`}>
                    {severity} Severity
                </span>
            </div>
            <p className="text-gray-700 mt-2 text-sm leading-relaxed flex-grow">
                {description}
            </p>
        </div>
    );
};

export default SmellCard;
