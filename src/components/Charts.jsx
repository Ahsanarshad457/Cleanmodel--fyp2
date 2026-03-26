import React from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    PointElement,
    LineElement,
    RadialLinearScale,
    ArcElement,
} from 'chart.js';
import { Bar, Radar, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    RadialLinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

// Chart Components
export const MetricsBarChart = ({ data }) => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: false,
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: '#1f2937',
                bodyColor: '#4b5563',
                borderColor: '#e5e7eb',
                borderWidth: 1,
                padding: 12,
                boxPadding: 4,
                usePointStyle: true
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 10,
                grid: {
                    color: '#f3f4f6',
                    drawBorder: false,
                },
                ticks: { color: '#6b7280', font: { family: "'Inter', sans-serif" }, stepSize: 3 }
            },
            x: {
                grid: {
                    display: false,
                    drawBorder: false,
                },
                ticks: { color: '#6b7280', font: { family: "'Inter', sans-serif" } }
            }
        },
        borderRadius: 4,
        barPercentage: 0.6,
    };

    return <Bar options={options} data={data} />;
};

export const QualityRadarChart = ({ data }) => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: { color: '#e5e7eb' },
                grid: { color: '#f3f4f6' },
                pointLabels: {
                    color: '#4b5563',
                    font: { family: "'Inter', sans-serif", size: 12, weight: '500' }
                },
                ticks: {
                    display: false,
                    min: 0,
                    max: 100
                }
            }
        },
        plugins: {
            legend: {
                position: 'bottom',
                labels: { usePointStyle: true, font: { family: "'Inter', sans-serif" } }
            },
            tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                padding: 10,
                callbacks: {
                    label: function (context) {
                        return ` ${context.dataset.label}: ${context.raw}%`;
                    }
                }
            }
        }
    };

    return <Radar options={options} data={data} />;
};

export const SmellsDoughnutChart = ({ data }) => {
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: { family: "'Inter', sans-serif", size: 13 }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#1f2937',
                bodyColor: '#4b5563',
                borderColor: '#e5e7eb',
                borderWidth: 1,
                padding: 12,
                displayColors: true,
                usePointStyle: true
            }
        }
    };

    return <Doughnut options={options} data={data} />;
};
