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
  
  const tickColor = '#a1a1aa'; // zinc-400
  const tooltipBackgroundColor = '#18181b'; // zinc-950
  const tooltipBorderColor = 'rgba(255, 255, 255, 0.1)';
  const accentColor = '#6366f1'; // indigo-500
  const neutralColor = '#71717a'; // zinc-500

  return (
    <div
      className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in-fast p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl relative overflow-hidden ring-1 ring-white/5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-20">
          <h3 id="modal-title" className="text-xl font-bold text-zinc-100 flex items-center gap-2">
            Feature: <span className="text-indigo-400">{featureTitle}</span>
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-8 custom-scrollbar">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                <p className="text-xs uppercase font-bold text-zinc-500 mb-1 tracking-wider">Importance Score</p>
                <p className="text-3xl font-bold text-zinc-100">{(feature.importance * 100).toFixed(2)}%</p>
              </div>
              <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/5 flex items-center">
                 <p className="text-sm text-zinc-400">
                     A higher score means this feature has a stronger impact on the prediction.
                 </p>
              </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-zinc-100 mb-2">Value Distribution</h4>
            <p className="text-sm text-zinc-500 mb-6 max-w-lg">How values for this feature are distributed across classes. This helps explain why the feature is important.</p>
            <div style={{ width: '100%', height: 300 }} className="bg-zinc-900/30 rounded-xl p-4 border border-white/5">
              <ResponsiveContainer>
                <AreaChart data={distributionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="value" tick={{ fill: tickColor, fontSize: 12 }} label={{ value: `Value of ${featureTitle}`, position: 'insideBottom', offset: -5, fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                        backgroundColor: tooltipBackgroundColor,
                        borderColor: tooltipBorderColor,
                        color: tickColor,
                        borderRadius: '0.75rem',
                        fontSize: '12px',
                        padding: '12px'
                    }}
                    formatter={(value: number, name: string) => [value.toFixed(2), name === 'churn' ? 'Churned' : 'Not Churned']}
                  />
                  <Legend wrapperStyle={{ color: tickColor, bottom: 0 }} formatter={(value) => <span className="text-zinc-400 text-xs uppercase font-bold ml-1">{value === 'churn' ? 'Churned' : 'Not Churned'}</span>} />
                  <Area type="monotone" dataKey="churn" stroke={accentColor} fill={accentColor} fillOpacity={0.1} name="Churned" strokeWidth={2} />
                  <Area type="monotone" dataKey="noChurn" stroke={neutralColor} fill={neutralColor} fillOpacity={0.1} name="Not Churned" strokeWidth={2} />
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
