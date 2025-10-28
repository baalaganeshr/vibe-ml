
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { type TrainingResults } from '../types';
import DownloadIcon from './icons/DownloadIcon';

interface ResultsPanelProps {
  results: TrainingResults;
  theme: 'light' | 'dark';
}

const MetricCard: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
  </div>
);

const ResultsPanel: React.FC<ResultsPanelProps> = ({ results, theme }) => {
  const { metrics, featureImportance } = results;
  const isDarkMode = theme === 'dark';
  
  const tickColor = isDarkMode ? '#9CA3AF' : '#6B7280';
  const gridColor = isDarkMode ? '#374151' : '#E5E7EB';
  const tooltipBackgroundColor = isDarkMode ? '#1F2937' : '#FFFFFF';
  const tooltipBorderColor = isDarkMode ? '#4B5563' : '#E5E7EB';

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">Model Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} color="text-green-500" />
          <MetricCard title="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} color="text-green-500" />
          <MetricCard title="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} color="text-yellow-500" />
          <MetricCard title="F1 Score" value={`${(metrics.f1 * 100).toFixed(1)}%`} color="text-red-500" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">Feature Importance</h3>
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={featureImportance} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis type="number" domain={[0, 'dataMax + 0.05']} tickFormatter={(tick) => `${(tick * 100).toFixed(0)}%`} tick={{ fill: tickColor }} />
                    <YAxis type="category" dataKey="feature" width={150} tick={{ fill: tickColor }} />
                    <Tooltip 
                        formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']}
                        cursor={{ fill: 'rgba(16, 185, 129, 0.1)' }}
                        contentStyle={{
                            backgroundColor: tooltipBackgroundColor,
                            borderColor: tooltipBorderColor,
                            color: tickColor,
                        }}
                    />
                    <Legend wrapperStyle={{ color: tickColor }}/>
                    <Bar dataKey="importance" fill="#22C55E" name="Importance" />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">Downloads</h3>
          <div className="flex space-x-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  <DownloadIcon />
                  Download Model (.pkl)
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  <DownloadIcon />
                  Download Predictions (.csv)
              </button>
          </div>
      </div>
    </div>
  );
};

export default ResultsPanel;
