import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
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

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 shadow-sm hover:border-white/10 transition-colors ${className}`}>
    {children}
  </div>
);

const GuardedComponent: React.FC<{ data: any; name: string; children: React.ReactNode }> = ({ data, name, children }) => {
    const isDataValid = () => {
        if (data === null || data === undefined) return false;
        if (Array.isArray(data) && data.length === 0) return false;
        if (typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 0) return false;
        return true;
    };

    if (!isDataValid()) {
        return (
            <Card className="flex flex-col items-center justify-center text-center min-h-[200px] border-yellow-500/10 bg-yellow-500/5">
                <AlertTriangleIcon className="w-8 h-8 text-yellow-500/50 mb-3" />
                <h4 className="font-semibold text-yellow-200/80">{name} Unavailable</h4>
                <p className="text-sm text-yellow-200/40 mt-1">No data generated for this metric.</p>
            </Card>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string; icon?: React.ReactNode }> = ({ label, value, tooltip, icon }) => (
    <div className="relative group text-center bg-zinc-800/40 border border-white/5 p-5 rounded-2xl hover:bg-zinc-800/60 transition-all duration-300">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1 block">{label}</span>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max max-w-[200px] p-2 text-xs text-slate-200 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
            {tooltip}
            <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-zinc-900 border-b border-r border-zinc-700 rotate-45"></div>
        </div>
    </div>
);

const TabControl: React.FC<{ activeTab: string; onChange: (tab: string) => void }> = ({ activeTab, onChange }) => (
    <div className="bg-black/30 p-1.5 rounded-xl inline-flex gap-1 border border-white/5 backdrop-blur-md">
        {['summary', 'performance', 'training'].map((tab) => (
            <button
                key={tab}
                onClick={() => onChange(tab)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
                    activeTab === tab
                        ? 'bg-zinc-700/80 text-white shadow-md shadow-black/20 ring-1 ring-white/10'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
            >
                {tab}
            </button>
        ))}
    </div>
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
  const tooltipStyle = { backgroundColor: '#18181b', borderColor: '#27272a', color: '#e4e4e7', borderRadius: '0.75rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' };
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
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="Proportion of correct predictions." />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Correct positive predictions." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Actual positives identified." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="Harmonic mean of precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <Card>
                    <h3 className="text-lg font-bold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }} width={140} />
                                <RechartsTooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']} cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }} contentStyle={tooltipStyle} />
                                <Bar dataKey="importance" radius={[0, 6, 6, 0]} onClick={handleFeatureClick} className="cursor-pointer transition-opacity hover:opacity-80">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={accentColor} />))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
              </GuardedComponent>
            </div>
            <Card className="h-full">
                 <h3 className="text-lg font-bold text-white mb-6">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-zinc-800/40 hover:bg-zinc-700/60 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/10 group">
                            <DownloadIcon className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" /> Model Artifact (.pkl)
                        </button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-zinc-800/40 hover:bg-zinc-700/60 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/10 group">
                            <DownloadIcon className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" /> Predictions (.csv)
                        </button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-zinc-800/40 hover:bg-zinc-700/60 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/10 group">
                            <DownloadIcon className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" /> Full Report (.json)
                        </button>
                    </div>
            </Card>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <Card>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-white">Confusion Matrix</h3>
                        <p className="text-sm text-slate-400 mt-1">Breakdown of correct vs. incorrect predictions.</p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/30"></div> Correct</div>
                        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/30"></div> Incorrect</div>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr_1fr] gap-3 items-center text-sm">
                    {/* Headers */}
                    <div className="text-center"></div>
                    <div className="text-slate-500 font-medium text-center pb-2 uppercase text-[10px] tracking-wider">Predicted Negative</div>
                    <div className="text-slate-500 font-medium text-center pb-2 uppercase text-[10px] tracking-wider">Predicted Positive</div>
                    
                    {/* Row 1: Actual Negative */}
                    <div className="text-slate-500 font-medium pr-3 text-right uppercase text-[10px] tracking-wider whitespace-nowrap rotate-180 [writing-mode:vertical-lr] h-24 flex items-center justify-center">Actual Negative</div>
                    
                    <div onClick={() => alert('Viewing True Negatives')} className="relative h-24 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4 cursor-pointer hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all group flex flex-col items-center justify-center">
                        <div className="text-2xl font-bold text-emerald-100 group-hover:scale-110 transition-transform">{confusionMatrix.tn}</div>
                        <div className="text-xs text-emerald-500/70 font-medium mt-1">True Negative</div>
                    </div>

                    <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="relative h-24 bg-rose-500/5 border border-rose-500/10 rounded-xl p-4 cursor-pointer hover:bg-rose-500/10 hover:border-rose-500/30 transition-all group flex flex-col items-center justify-center">
                        <div className="text-2xl font-bold text-rose-100 group-hover:scale-110 transition-transform">{confusionMatrix.fp}</div>
                        <div className="text-xs text-rose-500/70 font-medium mt-1">False Positive</div>
                    </div>

                    {/* Row 2: Actual Positive */}
                    <div className="text-slate-500 font-medium pr-3 text-right uppercase text-[10px] tracking-wider whitespace-nowrap rotate-180 [writing-mode:vertical-lr] h-24 flex items-center justify-center">Actual Positive</div>

                    <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="relative h-24 bg-rose-500/5 border border-rose-500/10 rounded-xl p-4 cursor-pointer hover:bg-rose-500/10 hover:border-rose-500/30 transition-all group flex flex-col items-center justify-center">
                        <div className="text-2xl font-bold text-rose-100 group-hover:scale-110 transition-transform">{confusionMatrix.fn}</div>
                        <div className="text-xs text-rose-500/70 font-medium mt-1">False Negative</div>
                    </div>

                    <div onClick={() => alert('Viewing True Positives')} className="relative h-24 bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-4 cursor-pointer hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all group flex flex-col items-center justify-center">
                        <div className="text-2xl font-bold text-emerald-100 group-hover:scale-110 transition-transform">{confusionMatrix.tp}</div>
                        <div className="text-xs text-emerald-500/70 font-medium mt-1">True Positive</div>
                    </div>
                </div>
            </Card>
        </GuardedComponent>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <Card>
                     <h3 className="text-lg font-bold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">Trade-off between true positive and false positive rates.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <Card>
                     <h3 className="text-lg font-bold text-white mb-1">PR Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">Trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey={'precision'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in">
      <GuardedComponent data={trainingHistory} name="Training History">
        <Card>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-white">Training History</h3>
                    <p className="text-sm text-slate-400">Metric progression over epochs.</p>
                </div>
            </div>

            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 11 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, bottom: -10 }} iconType="circle" />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="recall" stroke={accentColor} dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 pt-6 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div><span className="text-slate-500 text-xs uppercase tracking-wider block mb-1">Epochs</span> <span className="text-xl font-mono text-white">{hyperparameters.epochs}</span></div>
                    <div><span className="text-slate-500 text-xs uppercase tracking-wider block mb-1">Learning Rate</span> <span className="text-xl font-mono text-white">{hyperparameters.learningRate}</span></div>
                    <div><span className="text-slate-500 text-xs uppercase tracking-wider block mb-1">Batch Size</span> <span className="text-xl font-mono text-white">{hyperparameters.batchSize}</span></div>
                </div>
            </GuardedComponent>
        </Card>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <section className="flex flex-col items-center text-center space-y-4 pt-4">
        <h2 className="text-3xl font-bold text-white tracking-tight">Training Results</h2>
        <TabControl activeTab={activeTab} onChange={setActiveTab} />
      </section>

      <div className="pt-2">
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
