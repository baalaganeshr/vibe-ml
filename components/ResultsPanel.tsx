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
            <div className="bg-white/5 p-6 rounded-xl flex flex-col items-center justify-center text-center h-full min-h-[200px] border border-yellow-500/20">
                <AlertTriangleIcon className="w-8 h-8 text-yellow-500 mb-3" />
                <h4 className="font-semibold text-white">{name} Data Unavailable</h4>
                <p className="text-sm text-slate-400">The model did not generate data for this section.</p>
            </div>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string }> = ({ label, value, tooltip }) => (
    <div className="group relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-5 rounded-2xl hover:bg-zinc-800/50 transition-all duration-200 hover:border-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/5">
        <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-zinc-400 group-hover:text-zinc-300 transition-colors">{label}</span>
            <div className="h-1.5 w-1.5 rounded-full bg-indigo-500/50 group-hover:bg-indigo-400 transition-colors"></div>
        </div>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>

        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px] p-2.5 text-xs leading-relaxed text-zinc-200 bg-zinc-900 border border-white/10 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
            {tooltip}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-zinc-900 border-b border-r border-white/10 rotate-45"></div>
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
            active
            ? 'bg-zinc-700 text-white shadow-sm ring-1 ring-white/10'
            : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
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
  const tooltipStyle = { backgroundColor: '#18181b', borderColor: 'rgba(255, 255, 255, 0.1)', color: '#e4e4e7', borderRadius: '0.5rem', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' };
  const accentColor = '#6366f1'; // indigo-500
  const secondaryColor = '#8b5cf6'; // violet-500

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
    <div className="space-y-12 animate-fade-in">
       <GuardedComponent data={metrics} name="Key Metrics">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="How often the model is correct." />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Of all positive predictions, how many were correct." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Of all actual positives, how many did the model find." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="A single score balancing precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <div className="w-1 h-5 bg-indigo-500 rounded-full"></div>
                        Feature Importance
                    </h3>
                    <div style={{ width: '100%', height: 350 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 13, fontWeight: 500 }} width={140} />
                                <RechartsTooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']} cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={tooltipStyle} />
                                <Bar dataKey="importance" radius={[0, 6, 6, 0]} barSize={24} onClick={handleFeatureClick} className="cursor-pointer transition-opacity hover:opacity-80">
                                    {featureImportance.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index < 3 ? accentColor : '#3f3f46'} /> /* Top 3 highlights */
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
              </GuardedComponent>
            </div>
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl h-fit">
                 <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <div className="w-1 h-5 bg-violet-500 rounded-full"></div>
                    Downloads
                 </h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="group w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm border border-white/5 hover:border-white/10">
                            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors"><DownloadIcon width={16} height={16} /></div>
                            Model (.pkl)
                        </button>
                        <button onClick={handleDownloadPredictions} className="group w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm border border-white/5 hover:border-white/10">
                            <div className="p-1.5 rounded-lg bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20 transition-colors"><DownloadIcon width={16} height={16} /></div>
                            Predictions (.csv)
                        </button>
                        <button onClick={handleDownloadReport} className="group w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm border border-white/5 hover:border-white/10">
                            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors"><DownloadIcon width={16} height={16} /></div>
                            Report (.json)
                        </button>
                    </div>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <div className="w-1 h-5 bg-indigo-500 rounded-full"></div>
                    Confusion Matrix
                </h3>
                <p className="text-sm text-zinc-400 mb-6 max-w-2xl">Visualizes the performance of the classification algorithm.</p>
                <div className="inline-grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-3 items-center text-sm font-sans bg-zinc-950/50 p-4 rounded-xl border border-white/5 shadow-inner">
                    <div />
                    <div className="text-zinc-500 font-semibold text-center text-xs uppercase tracking-wider">Predicted: No</div>
                    <div className="text-zinc-500 font-semibold text-center text-xs uppercase tracking-wider">Predicted: Yes</div>
                    
                    <div className="text-zinc-500 font-semibold pr-4 text-right text-xs uppercase tracking-wider">Actual: No</div>
                    <div onClick={() => alert('Viewing True Negatives')} className="bg-emerald-500/10 p-4 sm:p-6 rounded-lg cursor-pointer transition-all hover:bg-emerald-500/20 text-center border border-emerald-500/10 hover:border-emerald-500/30 group"><div className="text-xl sm:text-2xl font-bold text-emerald-100 group-hover:scale-110 transition-transform">{confusionMatrix.tn}</div><div className="text-[10px] uppercase tracking-wider font-semibold text-emerald-500 mt-1">True Negative</div></div>
                    <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="bg-rose-500/10 p-4 sm:p-6 rounded-lg cursor-pointer transition-all hover:bg-rose-500/20 text-center border border-rose-500/10 hover:border-rose-500/30 group"><div className="text-xl sm:text-2xl font-bold text-rose-100 group-hover:scale-110 transition-transform">{confusionMatrix.fp}</div><div className="text-[10px] uppercase tracking-wider font-semibold text-rose-500 mt-1">False Positive</div></div>
                    
                    <div className="text-zinc-500 font-semibold pr-4 text-right text-xs uppercase tracking-wider">Actual: Yes</div>
                    <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="bg-rose-500/10 p-4 sm:p-6 rounded-lg cursor-pointer transition-all hover:bg-rose-500/20 text-center border border-rose-500/10 hover:border-rose-500/30 group"><div className="text-xl sm:text-2xl font-bold text-rose-100 group-hover:scale-110 transition-transform">{confusionMatrix.fn}</div><div className="text-[10px] uppercase tracking-wider font-semibold text-rose-500 mt-1">False Negative</div></div>
                    <div onClick={() => alert('Viewing True Positives')} className="bg-emerald-500/10 p-4 sm:p-6 rounded-lg cursor-pointer transition-all hover:bg-emerald-500/20 text-center border border-emerald-500/10 hover:border-emerald-500/30 group"><div className="text-xl sm:text-2xl font-bold text-emerald-100 group-hover:scale-110 transition-transform">{confusionMatrix.tp}</div><div className="text-[10px] uppercase tracking-wider font-semibold text-emerald-500 mt-1">True Positive</div></div>
                </div>
            </div>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                     <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <div className="w-1 h-5 bg-indigo-500 rounded-full"></div>
                        ROC Curve
                     </h3>
                     <p className="text-sm text-zinc-400 mb-6">Trade-off between true positive rate and false positive rate.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -30 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill="url(#colorUv)" fillOpacity={0.2} strokeWidth={3} /><defs><linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={accentColor} stopOpacity={0.3}/><stop offset="95%" stopColor={accentColor} stopOpacity={0}/></linearGradient></defs></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
                     <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <div className="w-1 h-5 bg-violet-500 rounded-full"></div>
                        Precision-Recall Curve
                     </h3>
                     <p className="text-sm text-zinc-400 mb-6">Trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -30 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey={'precision'} stroke={secondaryColor} fill="url(#colorPv)" fillOpacity={0.2} strokeWidth={3} /><defs><linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={secondaryColor} stopOpacity={0.3}/><stop offset="95%" stopColor={secondaryColor} stopOpacity={0}/></linearGradient></defs></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in">
      <GuardedComponent data={trainingHistory} name="Training History">
        <div className="bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <div className="w-1 h-5 bg-emerald-500 rounded-full"></div>
                Training History
            </h3>
            <p className="text-sm text-zinc-400 mb-6">Performance evolution over epochs.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, bottom: -10 }} />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={3}/>
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={3}/>
                  <Line type="monotone" dataKey="recall" stroke={accentColor} dot={false} strokeWidth={3}/>
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" dot={false} strokeWidth={3}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 border-t border-white/5 pt-6">
                    <h4 className="font-semibold text-white mb-2">Hyperparameters</h4>
                    <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-2 sm:space-y-0 text-sm">
                        <div><span className="text-slate-400">Epochs:</span> <span className="font-mono text-white">{hyperparameters.epochs}</span></div>
                        <div><span className="text-slate-400">Learning Rate:</span> <span className="font-mono text-white">{hyperparameters.learningRate}</span></div>
                        <div><span className="text-slate-400">Batch Size:</span> <span className="font-mono text-white">{hyperparameters.batchSize}</span></div>
                    </div>
                </div>
            </GuardedComponent>
        </div>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Model Report</h2>
            <p className="text-zinc-400">Comprehensive analysis of your model's performance.</p>
        </div>

        <div className="bg-zinc-800/50 p-1 rounded-lg flex space-x-1 border border-white/5">
            <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
            <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
            <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
        </div>
      </section>

      <div className="min-h-[500px]">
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