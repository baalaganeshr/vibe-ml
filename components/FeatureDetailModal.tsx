import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, Legend } from 'recharts';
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
  
  const tickColor = '#94a3b8';
  const tooltipBackgroundColor = '#1C1C1C';
  const tooltipBorderColor = 'rgba(255, 255, 255, 0.1)';
  const accentColor = '#3B82F6'; // blue-500
  const neutralColor = '#64748B'; // slate-500

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-[#141414] border border-white/10 rounded-xl w-full max-w-2xl max-h-[80vh] flex flex-col m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-white/10 flex-shrink-0">
          <h3 id="modal-title" className="text-lg font-semibold text-white">
            Feature: <span className="text-blue-400">{featureTitle}</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 transition-colors"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div>
            <p className="text-sm text-slate-400">Importance Score</p>
            <p className="text-2xl font-bold text-white">{(feature.importance * 100).toFixed(2)}%</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-2">Value Distribution</h4>
            <p className="text-sm text-slate-400 mb-4">Distribution of values for this feature, grouped by churn outcome.</p>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <AreaChart data={distributionData} margin={{ top: 5, right: 20, left: -20, bottom: 20 }}>
                  <XAxis dataKey="value" tick={{ fill: tickColor, fontSize: 12 }} label={{ value: `Value of ${featureTitle}`, position: 'insideBottom', offset: -15, fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                        backgroundColor: tooltipBackgroundColor,
                        borderColor: tooltipBorderColor,
                        color: tickColor,
                        borderRadius: '0.5rem',
                        fontSize: '12px',
                        padding: '5px'
                    }}
                    formatter={(value: number, name: string) => [value.toFixed(2), name === 'churn' ? 'Churned' : 'Not Churned']}
                  />
                  <Legend wrapperStyle={{ color: tickColor }} formatter={(value) => value === 'churn' ? 'Churned' : 'Not Churned'} />
                  <Area type="monotone" dataKey="churn" stroke={accentColor} fill={accentColor} fillOpacity={0.2} name="Churned"/>
                  <Area type="monotone" dataKey="noChurn" stroke={neutralColor} fill={neutralColor} fillOpacity={0.2} name="Not Churned"/>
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