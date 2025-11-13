import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { type FeatureImportance } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: FeatureImportance | null;
}

// Mock data generation for feature distributions
const generateDistributionData = (featureName: string) => {
  const data = [];
  const points = 20;
  
  let churnPeak = 10, noChurnPeak = 10;
  let churnSpread = 5, noChurnSpread = 5;

  switch(featureName) {
    case 'usage_frequency':
      churnPeak = 5; noChurnPeak = 15;
      break;
    case 'income':
      churnPeak = 8; noChurnPeak = 13;
      churnSpread = 4; noChurnSpread = 4;
      break;
    case 'age':
      churnPeak = 7; noChurnPeak = 12;
      break;
    case 'last_purchase_days_ago':
      churnPeak = 14; noChurnPeak = 6;
      break;
    case 'support_tickets':
      churnPeak = 16; noChurnPeak = 4;
      break;
    default:
      break;
  }

  for (let i = 0; i < points; i++) {
    const churnValue = Math.exp(-Math.pow(i - churnPeak, 2) / (2 * Math.pow(churnSpread, 2))) * (100 + Math.random() * 20);
    const noChurnValue = Math.exp(-Math.pow(i - noChurnPeak, 2) / (2 * Math.pow(noChurnSpread, 2))) * (100 + Math.random() * 20);
    data.push({
      value: i * 5,
      churn: churnValue,
      noChurn: noChurnValue,
    });
  }
  return data;
};

const titleCase = (str: string) => str.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

const FeatureDetailModal: React.FC<ModalProps> = ({ isOpen, onClose, feature }) => {
  if (!isOpen || !feature) return null;

  const distributionData = generateDistributionData(feature.feature);
  const featureTitle = titleCase(feature.feature);
  
  const tickColor = '#94a3b8'; // slate-400
  const gridColor = '#334155'; // slate-700
  const tooltipBackgroundColor = '#1e293b'; // slate-800
  const tooltipBorderColor = '#334155'; // slate-700

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-800">
          <h3 id="modal-title" className="text-xl font-bold text-slate-800 dark:text-slate-200">
            Feature Detail: <span className="text-emerald-500">{featureTitle}</span>
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Importance Score</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{(feature.importance * 100).toFixed(2)}%</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Value Distribution by Outcome</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">This chart shows the distribution of values for this feature, separated by whether the customer churned or not. This helps visualize why the feature is predictive.</p>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <AreaChart data={distributionData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                  <defs>
                    <linearGradient id="colorChurn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorNoChurn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="value" tick={{ fill: tickColor, fontSize: 12 }} label={{ value: `Value of ${featureTitle}`, position: 'insideBottom', offset: -15, fill: tickColor, fontSize: 12 }} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} label={{ value: 'Density', angle: -90, position: 'insideLeft', fill: tickColor, fontSize: 12, dx: -5 }}/>
                  <Tooltip
                    contentStyle={{
                        backgroundColor: tooltipBackgroundColor,
                        borderColor: tooltipBorderColor,
                        color: tickColor,
                        fontSize: '12px',
                        padding: '5px'
                    }}
                    formatter={(value: number, name: string) => [value.toFixed(2), name === 'churn' ? 'Churned' : 'Not Churned']}
                  />
                  <Legend wrapperStyle={{ color: tickColor }} formatter={(value) => value === 'churn' ? 'Churned' : 'Not Churned'} />
                  <Area type="monotone" dataKey="churn" stroke="#ef4444" fillOpacity={1} fill="url(#colorChurn)" name="Churned"/>
                  <Area type="monotone" dataKey="noChurn" stroke="#10b981" fillOpacity={1} fill="url(#colorNoChurn)" name="Not Churned"/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureDetailModal;