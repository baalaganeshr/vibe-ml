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

const GuardedComponent: React.FC<{ data: any; name: string; children: React.ReactNode }> = ({ data, name, children }) => {
    const isDataValid = () => {
        if (data === null || data === undefined) return false;
        if (Array.isArray(data) && data.length === 0) return false;
        if (typeof data === 'object' && !Array.isArray(data) && Object.keys(data).length === 0) return false;
        return true;
    };

    if (!isDataValid()) {
        return (
            <div className="bg-zinc-800/30 p-8 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[200px] border border-dashed border-zinc-700">
                <AlertTriangleIcon className="w-8 h-8 text-amber-500/50 mb-3" />
                <h4 className="font-semibold text-zinc-300">{name} Unavailable</h4>
                <p className="text-sm text-zinc-500 mt-1">No data generated for this section.</p>
            </div>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string; icon?: React.ReactNode }> = ({ label, value, tooltip, icon }) => (
    <div className="relative group p-5 bg-zinc-800/40 backdrop-blur-sm border border-white/5 rounded-2xl hover:bg-zinc-800/60 transition-colors">
        <div className="flex items-center gap-3 mb-2">
            {icon && <div className="p-1.5 bg-white/5 rounded-lg text-slate-400">{icon}</div>}
            <span className="text-sm font-medium text-slate-400">{label}</span>
        </div>
        <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{value}</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2.5 text-xs text-white bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
            {tooltip}
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-6 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            active ? 'bg-zinc-700 text-white shadow-lg ring-1 ring-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'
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

  const tickColor = '#94a3b8'; // slate-400
  const tooltipBackgroundColor = '#18181b';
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
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="How often the model is correct." icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>} />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Of all positive predictions, how many were correct." icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>} />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Of all actual positives, how many did the model find." icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>} />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="A single score balancing precision and recall." icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <div className="bg-zinc-800/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                    <h3 className="text-lg font-semibold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 13, fontWeight: 500 }} width={150} />
                                <RechartsTooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']} cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }} contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' }} />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={index < 3 ? accentColor : '#475569'} />))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
              </GuardedComponent>
            </div>
            <div className="bg-zinc-800/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl h-fit">
                 <h3 className="text-lg font-semibold text-white mb-4">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-colors text-sm font-medium border border-white/5"><DownloadIcon /> Model (.pkl)</button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-colors text-sm font-medium border border-white/5"><DownloadIcon /> Predictions (.csv)</button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-colors text-sm font-medium border border-white/5"><DownloadIcon /> Report (.json)</button>
                    </div>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <div className="bg-zinc-800/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-lg font-semibold text-white">Confusion Matrix</h3>
                        <p className="text-sm text-slate-400 mt-1">A breakdown of correct and incorrect predictions.</p>
                    </div>
                </div>

                <div className="flex justify-center">
                    <div className="inline-grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-3 items-center text-sm">
                        <div />
                        <div className="text-slate-400 font-medium text-center pb-2">Predicted: No</div>
                        <div className="text-slate-400 font-medium text-center pb-2">Predicted: Yes</div>

                        <div className="text-slate-400 font-medium pr-4 text-right">Actual: No</div>
                        <div onClick={() => alert('Viewing True Negatives')} className="w-32 h-24 bg-emerald-500/10 border border-emerald-500/20 rounded-xl cursor-pointer transition-all hover:bg-emerald-500/20 hover:scale-105 flex flex-col items-center justify-center group">
                            <div className="text-2xl font-bold text-emerald-100 group-hover:text-emerald-50 transition-colors">{confusionMatrix.tn}</div>
                            <div className="text-xs font-medium text-emerald-400 uppercase tracking-wider mt-1">True Neg</div>
                        </div>
                        <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="w-32 h-24 bg-rose-500/10 border border-rose-500/20 rounded-xl cursor-pointer transition-all hover:bg-rose-500/20 hover:scale-105 flex flex-col items-center justify-center group">
                            <div className="text-2xl font-bold text-rose-100 group-hover:text-rose-50 transition-colors">{confusionMatrix.fp}</div>
                            <div className="text-xs font-medium text-rose-400 uppercase tracking-wider mt-1">False Pos</div>
                        </div>

                        <div className="text-slate-400 font-medium pr-4 text-right">Actual: Yes</div>
                        <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="w-32 h-24 bg-rose-500/10 border border-rose-500/20 rounded-xl cursor-pointer transition-all hover:bg-rose-500/20 hover:scale-105 flex flex-col items-center justify-center group">
                            <div className="text-2xl font-bold text-rose-100 group-hover:text-rose-50 transition-colors">{confusionMatrix.fn}</div>
                            <div className="text-xs font-medium text-rose-400 uppercase tracking-wider mt-1">False Neg</div>
                        </div>
                        <div onClick={() => alert('Viewing True Positives')} className="w-32 h-24 bg-emerald-500/10 border border-emerald-500/20 rounded-xl cursor-pointer transition-all hover:bg-emerald-500/20 hover:scale-105 flex flex-col items-center justify-center group">
                            <div className="text-2xl font-bold text-emerald-100 group-hover:text-emerald-50 transition-colors">{confusionMatrix.tp}</div>
                            <div className="text-xs font-medium text-emerald-400 uppercase tracking-wider mt-1">True Pos</div>
                        </div>
                    </div>
                </div>
            </div>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-zinc-800/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                     <h3 className="text-lg font-semibold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">How well the model distinguishes classes.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -30 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} /><Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.2} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-zinc-800/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                     <h3 className="text-lg font-semibold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">The trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -30 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} /><Area type="monotone" dataKey={'precision'} stroke={accentColor} fill={accentColor} fillOpacity={0.2} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in">
      <GuardedComponent data={trainingHistory} name="Training History">
        <div className="bg-zinc-800/40 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-white mb-1">Training History</h3>
            <p className="text-sm text-slate-400 mb-6">How model performance changed during training.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, bottom: -10 }} />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="recall" stroke={accentColor} dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" dot={false} strokeWidth={2}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 border-t border-white/5 pt-6">
                    <h4 className="font-semibold text-white mb-4">Hyperparameters</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                            <span className="text-xs text-slate-400 block">Epochs</span>
                            <span className="font-mono text-white text-lg">{hyperparameters.epochs}</span>
                        </div>
                        <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                            <span className="text-xs text-slate-400 block">Learning Rate</span>
                            <span className="font-mono text-white text-lg">{hyperparameters.learningRate}</span>
                        </div>
                        <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                            <span className="text-xs text-slate-400 block">Batch Size</span>
                            <span className="font-mono text-white text-lg">{hyperparameters.batchSize}</span>
                        </div>
                    </div>
                </div>
            </GuardedComponent>
        </div>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in p-2">
      <section className="text-center pt-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">Model Report</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">An overview of your model's performance and characteristics.</p>
      </section>
      
      <div className="flex justify-center">
        <div className="flex items-center space-x-1 p-1.5 bg-zinc-900/50 backdrop-blur-md rounded-xl border border-white/5">
            <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
            <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
            <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
        </div>
      </div>

      <div className="pt-2 pb-12">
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
