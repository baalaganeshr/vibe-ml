import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
import { type TrainingResults, type FeatureImportance } from '../types';
import DownloadIcon from './icons/DownloadIcon';
import FeatureDetailModal from './FeatureDetailModal';
import ConfusionMatrixDetailModal from './ConfusionMatrixDetailModal';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import { CheckCircleIcon, ActivityIcon, ZapIcon, TargetIcon } from './icons/StatsIcons';

// --- MOCK DATA FOR MODALS --- //
const mockFalsePositives = [
    { id: 112, age: 34, income: 55000, usage_frequency: 2, last_purchase_days_ago: 180, support_tickets: 3, actual: 0, predicted: 1},
    { id: 451, age: 28, income: 42000, usage_frequency: 1, last_purchase_days_ago: 95, support_tickets: 4, actual: 0, predicted: 1 },
];
const mockFalseNegatives = [
    { id: 234, age: 55, income: 120000, usage_frequency: 15, last_purchase_days_ago: 12, support_tickets: 0, actual: 1, predicted: 0 },
    { id: 821, age: 41, income: 95000, usage_frequency: 25, last_purchase_days_ago: 5, support_tickets: 1, actual: 1, predicted: 0 },
];
const modalHeaders = ["ID", "Age", "Income", "Usage", "Last Purchase", "Tickets", "Actual", "Predicted"];


// --- HELPER COMPONENTS --- //

const GuardedComponent: React.FC<{ data: any; name: string; children: React.ReactNode }> = ({ data, name, children }) => {
    const isDataValid = () => {
        if (data === null || data === undefined) return false;
        if (Array.isArray(data) && data.length === 0) return false;
        if (typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 0) return false;
        return true;
    };

    if (!isDataValid()) {
        return (
            <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[200px] border border-amber-500/20">
                <AlertTriangleIcon className="w-8 h-8 text-amber-500 mb-3" />
                <h4 className="font-semibold text-white">{name} Unavailable</h4>
                <p className="text-sm text-zinc-400">The model did not generate data for this section.</p>
            </div>
        );
    }
    return <>{children}</>;
};

interface MetricDisplayProps {
  label: string;
  value: string;
  tooltip: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  colorClass: string;
}

const MetricDisplay: React.FC<MetricDisplayProps> = ({ label, value, tooltip, Icon, colorClass }) => (
    <div className="relative group flex flex-col items-start p-5 bg-zinc-900/40 border border-white/5 rounded-2xl hover:bg-zinc-800/60 transition-colors duration-300 backdrop-blur-sm">
        <div className={`p-2 rounded-lg bg-zinc-800/50 mb-3 ${colorClass} bg-opacity-10 ring-1 ring-inset ring-white/5`}>
            <Icon className={`w-5 h-5 ${colorClass}`} />
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-1">{value}</p>
        <span className="text-sm text-zinc-400 font-medium">{label}</span>

        {/* Tooltip */}
        <div className="absolute top-full mt-2 left-0 w-max max-w-[200px] p-2.5 text-xs text-zinc-300 bg-zinc-900 border border-white/10 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 backdrop-blur-md">
            {tooltip}
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`relative z-10 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
            active ? 'text-white bg-zinc-700/50 shadow-sm ring-1 ring-white/5' : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
        }`}
    >
        {children}
    </button>
);


// --- MAIN RESULTS PANEL --- //

interface ResultsPanelProps {
  results: TrainingResults;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ results }) => {
  const { metrics, featureImportance, trainingHistory, hyperparameters, prCurve, rocCurve, confusionMatrix } = results;
  const [activeTab, setActiveTab] = useState('summary');
  const [featureModalOpen, setFeatureModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureImportance | null>(null);
  const [confusionModal, setConfusionModal] = useState<{ isOpen: boolean; title: string; data: any[] }>({ isOpen: false, title: '', data: [] });

  const tickColor = '#a1a1aa'; // zinc-400
  const tooltipStyle = { backgroundColor: '#18181b', borderColor: 'rgba(255,255,255,0.1)', color: '#f4f4f5', borderRadius: '0.5rem', padding: '8px', fontSize: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' };
  const accentColor = '#6366f1'; // indigo-500

  const handleFeatureClick = (data: any) => {
    setSelectedFeature(data.payload);
    setFeatureModalOpen(true);
  };
  
  const handleConfusionClick = (title: string, data: any[]) => {
      setConfusionModal({ isOpen: true, title, data });
  };

  const handleDownload = (filename: string, content: string, type:string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handleDownloadModel = () => handleDownload('model.pkl', 'This is a mock model file.', 'application/octet-stream');
  const handleDownloadPredictions = () => handleDownload('predictions.csv', 'customerID,churn_prediction\n1,0\n2,1', 'text/csv');
  const handleDownloadReport = () => handleDownload('report.json', JSON.stringify(results, null, 2), 'application/json');

  const renderContent = () => {
    switch (activeTab) {
        case 'performance': return renderPerformance();
        case 'training': return renderTrainingHistory();
        default: return renderSummary();
    }
  };
  
  const renderSummary = () => (
    <div className="space-y-6 animate-fade-in">
       <GuardedComponent data={metrics} name="Key Metrics">
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="Correctness of predictions." Icon={CheckCircleIcon} colorClass="text-emerald-400" />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Correct positive predictions." Icon={TargetIcon} colorClass="text-indigo-400" />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Found actual positives." Icon={ZapIcon} colorClass="text-amber-400" />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="Harmonic mean." Icon={ActivityIcon} colorClass="text-violet-400" />
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-zinc-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                    <h3 className="text-lg font-semibold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }} width={100} />
                                <RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.05)', radius: 4 }} contentStyle={tooltipStyle} />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer">
                                    {featureImportance.slice().reverse().map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index > featureImportance.length - 4 ? accentColor : '#3f3f46'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
              </GuardedComponent>
            </div>
            <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm h-fit">
                 <h3 className="text-lg font-semibold text-white mb-4">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-zinc-800/50 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium border border-white/5 group">
                            <DownloadIcon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" /> Model (.pkl)
                        </button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-zinc-800/50 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium border border-white/5 group">
                            <DownloadIcon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" /> Predictions (.csv)
                        </button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-zinc-800/50 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium border border-white/5 group">
                            <DownloadIcon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" /> Report (.json)
                        </button>
                    </div>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-6 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
                    <div>
                        <h3 className="text-lg font-semibold text-white">Confusion Matrix</h3>
                        <p className="text-sm text-zinc-400">Breakdown of predictions vs actuals.</p>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-3 max-w-2xl mx-auto">
                    {/* Headers */}
                    <div />
                    <div className="text-zinc-500 font-medium text-xs uppercase tracking-wider text-center py-2">Pred: No</div>
                    <div className="text-zinc-500 font-medium text-xs uppercase tracking-wider text-center py-2">Pred: Yes</div>
                    
                    {/* Row 1 */}
                    <div className="text-zinc-500 font-medium text-xs uppercase tracking-wider flex items-center justify-end pr-4">Actual: No</div>
                    <div onClick={() => alert('Viewing True Negatives')} className="relative group bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl cursor-pointer hover:bg-emerald-500/20 transition-all duration-200 text-center">
                        <div className="text-2xl font-bold text-emerald-400">{confusionMatrix.tn}</div>
                        <div className="text-[10px] text-emerald-500/70 font-medium uppercase tracking-wide mt-1">True Negative</div>
                    </div>
                    <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="relative group bg-rose-500/10 border border-rose-500/20 p-6 rounded-xl cursor-pointer hover:bg-rose-500/20 transition-all duration-200 text-center">
                        <div className="text-2xl font-bold text-rose-400">{confusionMatrix.fp}</div>
                        <div className="text-[10px] text-rose-500/70 font-medium uppercase tracking-wide mt-1">False Positive</div>
                         <div className="absolute inset-0 border-2 border-rose-500/0 group-hover:border-rose-500/30 rounded-xl transition-all duration-200" />
                    </div>
                    
                    {/* Row 2 */}
                    <div className="text-zinc-500 font-medium text-xs uppercase tracking-wider flex items-center justify-end pr-4">Actual: Yes</div>
                    <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="relative group bg-rose-500/10 border border-rose-500/20 p-6 rounded-xl cursor-pointer hover:bg-rose-500/20 transition-all duration-200 text-center">
                         <div className="text-2xl font-bold text-rose-400">{confusionMatrix.fn}</div>
                        <div className="text-[10px] text-rose-500/70 font-medium uppercase tracking-wide mt-1">False Negative</div>
                         <div className="absolute inset-0 border-2 border-rose-500/0 group-hover:border-rose-500/30 rounded-xl transition-all duration-200" />
                    </div>
                    <div onClick={() => alert('Viewing True Positives')} className="relative group bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl cursor-pointer hover:bg-emerald-500/20 transition-all duration-200 text-center">
                        <div className="text-2xl font-bold text-emerald-400">{confusionMatrix.tp}</div>
                        <div className="text-[10px] text-emerald-500/70 font-medium uppercase tracking-wide mt-1">True Positive</div>
                    </div>
                </div>
            </div>
        </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
                     <h3 className="text-lg font-semibold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-zinc-400 mb-6">Trade-off between True Positive Rate and False Positive Rate.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={tooltipStyle} />
                                <Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
                     <h3 className="text-lg font-semibold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-zinc-400 mb-6">Trade-off between Precision and Recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={tooltipStyle} />
                                <Area type="monotone" dataKey={'precision'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in space-y-6">
      <GuardedComponent data={trainingHistory} name="Training History">
        <div className="bg-zinc-900/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-1">Training History</h3>
            <p className="text-sm text-zinc-400 mb-6">Metric progression over epochs.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, bottom: -10 }} />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                  <Line type="monotone" dataKey="precision" stroke="#6366f1" dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                  <Line type="monotone" dataKey="recall" stroke="#f59e0b" dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                  <Line type="monotone" dataKey="f1" stroke="#8b5cf6" dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 border-t border-white/5 pt-6">
                    <h4 className="font-medium text-zinc-300 mb-4 text-sm uppercase tracking-wide">Hyperparameters</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                        <div className="bg-zinc-800/30 rounded-lg p-3 border border-white/5">
                            <span className="block text-zinc-500 text-xs mb-1">Epochs</span>
                            <span className="font-mono text-white font-medium">{hyperparameters.epochs}</span>
                        </div>
                        <div className="bg-zinc-800/30 rounded-lg p-3 border border-white/5">
                             <span className="block text-zinc-500 text-xs mb-1">Learning Rate</span>
                             <span className="font-mono text-white font-medium">{hyperparameters.learningRate}</span>
                        </div>
                        <div className="bg-zinc-800/30 rounded-lg p-3 border border-white/5">
                             <span className="block text-zinc-500 text-xs mb-1">Batch Size</span>
                             <span className="font-mono text-white font-medium">{hyperparameters.batchSize}</span>
                        </div>
                    </div>
                </div>
            </GuardedComponent>
        </div>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-12">
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-3xl font-bold text-white tracking-tight mb-2">Model Report</h2>
            <p className="text-zinc-400">Comprehensive analysis of your model performance.</p>
        </div>
        <div className="bg-zinc-900/80 p-1 rounded-xl flex gap-1 border border-white/5 shadow-sm backdrop-blur-sm">
            <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
            <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
            <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
        </div>
      </section>
      
      {renderContent()}

      <FeatureDetailModal isOpen={featureModalOpen} onClose={() => setFeatureModalOpen(false)} feature={selectedFeature} />
      <ConfusionMatrixDetailModal 
        isOpen={confusionModal.isOpen} 
        onClose={() => setConfusionModal({ ...confusionModal, isOpen: false })} 
        title={confusionModal.title}
        data={confusionModal.data}
        headers={modalHeaders}
      />
    </div>
  );
};

export default ResultsPanel;
