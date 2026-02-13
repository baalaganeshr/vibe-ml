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
    <div className={`bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 shadow-sm ${className}`}>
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
            <Card className="flex flex-col items-center justify-center text-center h-full min-h-[200px] border-yellow-500/10 bg-yellow-500/5">
                <div className="bg-yellow-500/10 p-3 rounded-full mb-3">
                    <AlertTriangleIcon className="w-6 h-6 text-yellow-500" />
                </div>
                <h4 className="font-semibold text-slate-200">{name} Data Unavailable</h4>
                <p className="text-sm text-slate-400 mt-1">The model did not generate data for this section.</p>
            </Card>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string }> = ({ label, value, tooltip }) => (
    <div className="relative group text-center bg-white/5 hover:bg-white/10 transition-colors p-5 rounded-xl border border-white/5">
        <span className="text-sm font-medium text-slate-400">{label}</span>
        <p className="text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">{value}</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2 text-xs text-slate-200 bg-zinc-800 border border-zinc-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
            {tooltip}
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            active
                ? 'bg-zinc-800 text-white shadow-sm ring-1 ring-white/5'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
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

  const theme = {
      tick: '#94a3b8', // slate-400
      grid: '#27272a', // zinc-800
      tooltipBg: '#18181b', // zinc-900
      tooltipBorder: 'rgba(255, 255, 255, 0.1)',
      accent: '#6366f1', // indigo-500
      accentHover: '#4f46e5', // indigo-600
      success: '#10b981', // emerald-500
      warning: '#f59e0b', // amber-500
  };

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

  const CustomTooltip = ({ active, payload, label, formatter }: any) => {
      if (active && payload && payload.length) {
          return (
              <div className="bg-zinc-900 border border-white/10 p-3 rounded-lg shadow-xl">
                  {label && <p className="text-slate-400 text-xs mb-1">{label}</p>}
                  {payload.map((entry: any, index: number) => (
                      <p key={index} style={{ color: entry.color }} className="text-sm font-medium">
                          {entry.name}: {formatter ? formatter(entry.value) : entry.value}
                      </p>
                  ))}
              </div>
          );
      }
      return null;
  };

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
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="How often the model is correct." />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Of all positive predictions, how many were correct." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Of all actual positives, how many did the model find." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="A single score balancing precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <Card>
                    <h3 className="text-lg font-bold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: theme.tick, fontSize: 12 }} width={120} />
                                <RechartsTooltip content={<CustomTooltip formatter={(val: number) => `${(val * 100).toFixed(1)}%`} />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer transition-opacity hover:opacity-80">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={theme.accent} />))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
              </GuardedComponent>
            </div>
            <Card>
                 <h3 className="text-lg font-bold text-white mb-6">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 hover:text-white transition-all duration-200 text-sm border border-white/5 group">
                            <div className="p-1.5 bg-zinc-700/50 rounded-md group-hover:bg-zinc-700 transition-colors"><DownloadIcon className="w-4 h-4"/></div>
                            Model Artifact (.pkl)
                        </button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 hover:text-white transition-all duration-200 text-sm border border-white/5 group">
                            <div className="p-1.5 bg-zinc-700/50 rounded-md group-hover:bg-zinc-700 transition-colors"><DownloadIcon className="w-4 h-4"/></div>
                            Predictions (.csv)
                        </button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 hover:text-white transition-all duration-200 text-sm border border-white/5 group">
                             <div className="p-1.5 bg-zinc-700/50 rounded-md group-hover:bg-zinc-700 transition-colors"><DownloadIcon className="w-4 h-4"/></div>
                            Full Report (.json)
                        </button>
                    </div>
            </Card>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-6 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <Card>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-white">Confusion Matrix</h3>
                        <p className="text-sm text-slate-400 mt-1">Breakdown of correct and incorrect predictions.</p>
                    </div>
                </div>

                <div className="max-w-2xl mx-auto bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                    <div className="grid grid-cols-[auto_1fr_1fr] gap-3 text-sm">
                        {/* Header Row */}
                        <div className="col-start-2 text-center text-slate-500 font-medium pb-2">Predicted: No</div>
                        <div className="col-start-3 text-center text-slate-500 font-medium pb-2">Predicted: Yes</div>

                        {/* Actual No Row */}
                        <div className="flex items-center justify-end pr-4 text-slate-500 font-medium">Actual: No</div>
                        <button
                            onClick={() => alert('Viewing True Negatives')}
                            className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 p-6 rounded-lg transition-all duration-200 text-center group"
                        >
                            <div className="text-2xl font-bold text-white group-hover:scale-105 transition-transform">{confusionMatrix.tn}</div>
                            <div className="text-xs text-emerald-400 font-medium mt-1">True Negative</div>
                        </button>
                        <button
                            onClick={() => handleConfusionClick('False Positives', mockFalsePositives)}
                            className="bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 p-6 rounded-lg transition-all duration-200 text-center group"
                        >
                            <div className="text-2xl font-bold text-white group-hover:scale-105 transition-transform">{confusionMatrix.fp}</div>
                            <div className="text-xs text-rose-400 font-medium mt-1">False Positive</div>
                        </button>

                        {/* Actual Yes Row */}
                        <div className="flex items-center justify-end pr-4 text-slate-500 font-medium">Actual: Yes</div>
                        <button
                            onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)}
                            className="bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 p-6 rounded-lg transition-all duration-200 text-center group"
                        >
                            <div className="text-2xl font-bold text-white group-hover:scale-105 transition-transform">{confusionMatrix.fn}</div>
                            <div className="text-xs text-rose-400 font-medium mt-1">False Negative</div>
                        </button>
                        <button
                            onClick={() => alert('Viewing True Positives')}
                            className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 p-6 rounded-lg transition-all duration-200 text-center group"
                        >
                            <div className="text-2xl font-bold text-white group-hover:scale-105 transition-transform">{confusionMatrix.tp}</div>
                            <div className="text-xs text-emerald-400 font-medium mt-1">True Positive</div>
                        </button>
                    </div>
                </div>
            </Card>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <Card>
                     <h3 className="text-lg font-bold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">How well the model distinguishes classes.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <defs>
                                    <linearGradient id="colorRoc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={theme.accent} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={theme.accent} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey={'fpr'} tick={{ fill: theme.tick, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: theme.tick, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey={'tpr'} stroke={theme.accent} fill="url(#colorRoc)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <Card>
                     <h3 className="text-lg font-bold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">The trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <defs>
                                    <linearGradient id="colorPr" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={theme.accent} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={theme.accent} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey={'recall'} tick={{ fill: theme.tick, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: theme.tick, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip content={<CustomTooltip />} />
                                <Area type="monotone" dataKey={'precision'} stroke={theme.accent} fill="url(#colorPr)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in space-y-6">
      <GuardedComponent data={trainingHistory} name="Training History">
        <Card>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-white">Training History</h3>
                    <p className="text-sm text-slate-400 mt-1">Performance evolution over epochs.</p>
                </div>
            </div>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: theme.tick, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: theme.tick, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip content={<CustomTooltip formatter={(val: number) => val.toFixed(3)} />} />
                  <Legend wrapperStyle={{fontSize: "12px", color: theme.tick, paddingTop: "20px" }} iconType="circle" />
                  <Line type="monotone" dataKey="accuracy" stroke={theme.success} dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="recall" stroke={theme.accent} dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="f1" stroke={theme.warning} dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 border-t border-white/5 pt-6">
                    <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">Hyperparameters</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white/5 rounded-lg p-3">
                            <span className="block text-xs text-slate-500 mb-1">Epochs</span>
                            <span className="font-mono text-white text-lg">{hyperparameters.epochs}</span>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3">
                            <span className="block text-xs text-slate-500 mb-1">Learning Rate</span>
                            <span className="font-mono text-white text-lg">{hyperparameters.learningRate}</span>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3">
                            <span className="block text-xs text-slate-500 mb-1">Batch Size</span>
                            <span className="font-mono text-white text-lg">{hyperparameters.batchSize}</span>
                        </div>
                    </div>
                </div>
            </GuardedComponent>
        </Card>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-6 pb-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Model Report</h2>
            <p className="text-slate-400">Analysis and performance metrics.</p>
          </div>
          <div className="bg-zinc-900/80 p-1 rounded-xl flex gap-1 border border-white/5 backdrop-blur-sm self-start sm:self-auto">
            <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
            <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
            <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
          </div>
      </div>

      <div className="min-h-[400px]">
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