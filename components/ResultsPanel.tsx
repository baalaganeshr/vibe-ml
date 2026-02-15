import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, LineChart, Line, Legend, AreaChart, Area, CartesianGrid } from 'recharts';
import { type TrainingResults, type FeatureImportance } from '../types';
import DownloadIcon from './icons/DownloadIcon';
import FeatureDetailModal from './FeatureDetailModal';
import ConfusionMatrixDetailModal from './ConfusionMatrixDetailModal';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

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
            <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[200px] border border-white/5">
                <AlertTriangleIcon className="w-8 h-8 text-amber-500/50 mb-3" />
                <h4 className="font-semibold text-zinc-300">{name} Unavailable</h4>
                <p className="text-sm text-zinc-500">No data generated for this section.</p>
            </div>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string; trend?: string }> = ({ label, value, tooltip, trend }) => (
    <div className="group relative overflow-hidden bg-zinc-900/50 backdrop-blur-sm p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300 shadow-sm">
        <div className="flex justify-between items-start mb-2">
            <span className="text-sm font-medium text-zinc-400">{label}</span>
            {trend && <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-full">{trend}</span>}
        </div>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2 text-xs text-zinc-200 bg-zinc-800 border border-zinc-700 rounded-md shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            {tooltip}
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`relative px-6 py-2 text-sm font-medium rounded-full transition-all duration-200 z-10 ${
            active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
        }`}
    >
        {active && (
            <div className="absolute inset-0 bg-zinc-800 rounded-full shadow-sm -z-10 animate-fade-in-fast border border-white/5"></div>
        )}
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

  const tickColor = '#71717a'; // zinc-500
  const tooltipBackgroundColor = '#18181b'; // zinc-900
  const tooltipBorderColor = 'rgba(255, 255, 255, 0.1)';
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
    <div className="space-y-8 animate-fade-in">
       <GuardedComponent data={metrics} name="Key Metrics">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="How often the model is correct." />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Of all positive predictions, how many were correct." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Of all actual positives, how many did the model find." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="A single score balancing precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5 h-full">
                    <h3 className="text-lg font-semibold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 13, fontWeight: 500 }} width={120} />
                                <RechartsTooltip
                                    cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                    contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: '#e4e4e7', borderRadius: '0.75rem', padding: '0.75rem' }}
                                    itemStyle={{ color: '#e4e4e7' }}
                                    formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']}
                                />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer transition-opacity hover:opacity-80">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={index < 3 ? '#818cf8' : '#4f46e5'} />))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
              </GuardedComponent>
            </div>
            <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                 <h3 className="text-lg font-semibold text-white mb-6">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center justify-between px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium group">
                            <span className="flex items-center gap-3"><span className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-400 group-hover:bg-indigo-500/30 transition-colors"><DownloadIcon className="w-4 h-4"/></span> Model Artifact</span>
                            <span className="text-xs text-zinc-500 uppercase tracking-wider">PKL</span>
                        </button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center justify-between px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium group">
                            <span className="flex items-center gap-3"><span className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-400 group-hover:bg-indigo-500/30 transition-colors"><DownloadIcon className="w-4 h-4"/></span> Predictions</span>
                             <span className="text-xs text-zinc-500 uppercase tracking-wider">CSV</span>
                        </button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center justify-between px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium group">
                            <span className="flex items-center gap-3"><span className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-400 group-hover:bg-indigo-500/30 transition-colors"><DownloadIcon className="w-4 h-4"/></span> Full Report</span>
                             <span className="text-xs text-zinc-500 uppercase tracking-wider">JSON</span>
                        </button>
                    </div>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
                     <div>
                        <h3 className="text-lg font-semibold text-white mb-1">Confusion Matrix</h3>
                        <p className="text-sm text-zinc-400">A breakdown of correct and incorrect predictions. Click a cell to view details.</p>
                     </div>
                     <div className="text-xs text-zinc-500 flex gap-4">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-emerald-500/20 border border-emerald-500/30"></div> Correct</div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-rose-500/20 border border-rose-500/30"></div> Incorrect</div>
                     </div>
                </div>

                <div className="inline-grid grid-cols-[auto_minmax(100px,1fr)_minmax(100px,1fr)] gap-3 items-stretch text-sm mx-auto p-4 bg-black/20 rounded-xl border border-white/5">
                    {/* Header Row */}
                    <div className="col-start-2 text-center text-zinc-500 text-xs font-medium uppercase tracking-wider pb-2">Predicted No</div>
                    <div className="col-start-3 text-center text-zinc-500 text-xs font-medium uppercase tracking-wider pb-2">Predicted Yes</div>

                    {/* Row 1: Actual No */}
                    <div className="flex items-center justify-end pr-4 text-zinc-500 text-xs font-medium uppercase tracking-wider">Actual No</div>
                    
                    {/* True Negative (Correct) */}
                    <button
                        type="button"
                        onClick={() => alert('Viewing True Negatives')}
                        className="group relative flex flex-col items-center justify-center p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-lg hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 cursor-pointer"
                        aria-label={`True Negatives: ${confusionMatrix.tn}`}
                    >
                         <span className="text-2xl font-bold text-emerald-400 group-hover:scale-110 transition-transform">{confusionMatrix.tn}</span>
                         <span className="text-[10px] text-emerald-500/70 uppercase tracking-wide mt-1">True Neg</span>
                    </button>

                    {/* False Positive (Incorrect) */}
                    <button
                        type="button"
                        onClick={() => handleConfusionClick('False Positives', mockFalsePositives)}
                        className="group relative flex flex-col items-center justify-center p-4 bg-rose-500/5 border border-rose-500/10 rounded-lg hover:bg-rose-500/10 hover:border-rose-500/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-500/50 cursor-pointer"
                        aria-label={`False Positives: ${confusionMatrix.fp}`}
                    >
                         <span className="text-2xl font-bold text-rose-400 group-hover:scale-110 transition-transform">{confusionMatrix.fp}</span>
                         <span className="text-[10px] text-rose-500/70 uppercase tracking-wide mt-1">False Pos</span>
                    </button>

                    {/* Row 2: Actual Yes */}
                    <div className="flex items-center justify-end pr-4 text-zinc-500 text-xs font-medium uppercase tracking-wider">Actual Yes</div>

                    {/* False Negative (Incorrect) */}
                    <button
                        type="button"
                        onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)}
                        className="group relative flex flex-col items-center justify-center p-4 bg-rose-500/5 border border-rose-500/10 rounded-lg hover:bg-rose-500/10 hover:border-rose-500/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-500/50 cursor-pointer"
                        aria-label={`False Negatives: ${confusionMatrix.fn}`}
                    >
                         <span className="text-2xl font-bold text-rose-400 group-hover:scale-110 transition-transform">{confusionMatrix.fn}</span>
                         <span className="text-[10px] text-rose-500/70 uppercase tracking-wide mt-1">False Neg</span>
                    </button>

                    {/* True Positive (Correct) */}
                    <button
                        type="button"
                        onClick={() => alert('Viewing True Positives')}
                        className="group relative flex flex-col items-center justify-center p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-lg hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 cursor-pointer"
                        aria-label={`True Positives: ${confusionMatrix.tp}`}
                    >
                         <span className="text-2xl font-bold text-emerald-400 group-hover:scale-110 transition-transform">{confusionMatrix.tp}</span>
                         <span className="text-[10px] text-emerald-500/70 uppercase tracking-wide mt-1">True Pos</span>
                    </button>
                </div>
            </div>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                     <h3 className="text-lg font-semibold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-zinc-400 mb-6">True Positive Rate vs False Positive Rate.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <defs>
                                    <linearGradient id="colorRoc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={accentColor} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={accentColor} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem' }} />
                                <Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill="url(#colorRoc)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                     <h3 className="text-lg font-semibold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-zinc-400 mb-6">Precision vs Recall at different thresholds.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                             <AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <defs>
                                    <linearGradient id="colorPr" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={accentColor} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={accentColor} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem' }} />
                                <Area type="monotone" dataKey={'precision'} stroke={accentColor} fill="url(#colorPr)" strokeWidth={2} />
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
        <div className="bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-1">Training History</h3>
            <p className="text-sm text-zinc-400 mb-6">Performance metrics over epochs.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip
                    contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem' }}
                    formatter={(value: number) => value.toFixed(3)}
                    itemStyle={{ paddingBottom: 2 }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px', fontSize: "12px" }} />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" strokeWidth={2} dot={{ r: 0 }} activeDot={{ r: 4, fill: '#10b981' }} />
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 0 }} activeDot={{ r: 4, fill: '#8B5CF6' }} />
                  <Line type="monotone" dataKey="recall" stroke={accentColor} strokeWidth={2} dot={{ r: 0 }} activeDot={{ r: 4, fill: accentColor }} />
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" strokeWidth={2} dot={{ r: 0 }} activeDot={{ r: 4, fill: '#f59e0b' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 pt-6 border-t border-white/5">
                    <h4 className="font-medium text-white mb-3 text-sm uppercase tracking-wider opacity-70">Hyperparameters</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white/5 rounded-lg p-3 border border-white/5"><span className="block text-xs text-zinc-500">Epochs</span> <span className="font-mono text-zinc-200">{hyperparameters.epochs}</span></div>
                        <div className="bg-white/5 rounded-lg p-3 border border-white/5"><span className="block text-xs text-zinc-500">Learning Rate</span> <span className="font-mono text-zinc-200">{hyperparameters.learningRate}</span></div>
                        <div className="bg-white/5 rounded-lg p-3 border border-white/5"><span className="block text-xs text-zinc-500">Batch Size</span> <span className="font-mono text-zinc-200">{hyperparameters.batchSize}</span></div>
                    </div>
                </div>
            </GuardedComponent>
        </div>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pt-24 pb-8 px-4 sm:px-8 max-w-7xl mx-auto">
      <section className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Model Report</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">Comprehensive analysis of your model's performance.</p>
      </section>
      
      <div className="flex justify-center mb-8">
          <div className="inline-flex bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/5 ring-1 ring-black/20 shadow-xl">
            <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
            <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
            <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
          </div>
      </div>

      <div>
        {renderContent()}
      </div>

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
