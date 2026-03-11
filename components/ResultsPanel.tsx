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
    <div className="relative group text-center bg-zinc-900/50 border border-white/5 p-6 rounded-2xl shadow-sm hover:bg-zinc-800/50 transition-colors">
        <span className="text-sm font-medium text-slate-400">{label}</span>
        <p className="text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">{value}</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-max max-w-[200px] p-2.5 text-xs text-slate-200 bg-zinc-800 border border-white/10 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-10 text-center">
            {tooltip}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-white/10"></div>
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        type="button"
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            active ? 'bg-zinc-800 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'
        }`}
        aria-selected={active}
        role="tab"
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
  const tooltipBackgroundColor = '#1C1C1C';
  const tooltipBorderColor = 'rgba(255, 255, 255, 0.1)';
  const accentColor = '#3B82F6'; // blue-500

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
                <div className="bg-zinc-900/50 border border-white/5 p-6 sm:p-8 rounded-2xl shadow-sm">
                    <h3 className="text-lg font-bold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12 }} width={150} />
                                <RechartsTooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.5rem' }} />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={accentColor} />))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
              </GuardedComponent>
            </div>
            <div className="bg-zinc-900/50 border border-white/5 p-6 sm:p-8 rounded-2xl shadow-sm">
                 <h3 className="text-lg font-bold text-white mb-6">Downloads</h3>
                    <div className="space-y-3">
                        <button type="button" onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm focus-visible:ring-2 focus-visible:ring-indigo-500 outline-none group"><DownloadIcon className="text-slate-500 group-hover:text-indigo-400 transition-colors" /> Model (.pkl)</button>
                        <button type="button" onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm focus-visible:ring-2 focus-visible:ring-indigo-500 outline-none group"><DownloadIcon className="text-slate-500 group-hover:text-indigo-400 transition-colors" /> Predictions (.csv)</button>
                        <button type="button" onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm focus-visible:ring-2 focus-visible:ring-indigo-500 outline-none group"><DownloadIcon className="text-slate-500 group-hover:text-indigo-400 transition-colors" /> Report (.json)</button>
                    </div>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Confusion Matrix</h3>
                <p className="text-sm text-slate-400 mb-4 max-w-2xl">A breakdown of correct and incorrect predictions. Click a cell to inspect samples.</p>
                <div className="inline-grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-2 items-center text-sm font-sans bg-black/20 p-4 rounded-xl border border-white/5">
                    <div />
                    <div className="text-slate-400 font-semibold text-center p-2 text-xs sm:text-sm">Predicted: No</div>
                    <div className="text-slate-400 font-semibold text-center p-2 text-xs sm:text-sm">Predicted: Yes</div>
                    
                    <div className="text-slate-400 font-semibold p-2 pr-4 text-right">Actual: No</div>
                    <button type="button" aria-label="View True Negatives" onClick={() => alert('Viewing True Negatives')} className="bg-emerald-500/10 p-2 sm:p-4 rounded-lg cursor-pointer transition-all hover:bg-emerald-500/20 text-center focus-visible:ring-2 focus-visible:ring-emerald-500 outline-none hover:shadow-lg"><div className="text-lg sm:text-xl font-bold text-white">{confusionMatrix.tn}</div><div className="text-[10px] leading-tight sm:text-xs text-emerald-300 font-medium">True Negative</div></button>
                    <button type="button" aria-label="View False Positives" onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="bg-rose-500/10 p-2 sm:p-4 rounded-lg cursor-pointer transition-all hover:bg-rose-500/20 text-center focus-visible:ring-2 focus-visible:ring-rose-500 outline-none hover:shadow-lg"><div className="text-lg sm:text-xl font-bold text-white">{confusionMatrix.fp}</div><div className="text-[10px] leading-tight sm:text-xs text-rose-300 font-medium">False Positive</div></button>
                    
                    <div className="text-slate-400 font-semibold p-2 pr-4 text-right">Actual: Yes</div>
                    <button type="button" aria-label="View False Negatives" onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="bg-rose-500/10 p-2 sm:p-4 rounded-lg cursor-pointer transition-all hover:bg-rose-500/20 text-center focus-visible:ring-2 focus-visible:ring-rose-500 outline-none hover:shadow-lg"><div className="text-lg sm:text-xl font-bold text-white">{confusionMatrix.fn}</div><div className="text-[10px] leading-tight sm:text-xs text-rose-300 font-medium">False Negative</div></button>
                    <button type="button" aria-label="View True Positives" onClick={() => alert('Viewing True Positives')} className="bg-emerald-500/10 p-2 sm:p-4 rounded-lg cursor-pointer transition-all hover:bg-emerald-500/20 text-center focus-visible:ring-2 focus-visible:ring-emerald-500 outline-none hover:shadow-lg"><div className="text-lg sm:text-xl font-bold text-white">{confusionMatrix.tp}</div><div className="text-[10px] leading-tight sm:text-xs text-emerald-300 font-medium">True Positive</div></button>
                </div>
            </div>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-zinc-900/50 border border-white/5 p-6 sm:p-8 rounded-2xl shadow-sm">
                     <h3 className="text-lg font-bold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">How well the model distinguishes classes.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -30 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.5rem' }} /><Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.2} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-zinc-900/50 border border-white/5 p-6 sm:p-8 rounded-2xl shadow-sm">
                     <h3 className="text-lg font-bold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">The trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -30 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.5rem' }} /><Area type="monotone" dataKey={'precision'} stroke={accentColor} fill={accentColor} fillOpacity={0.2} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in">
      <GuardedComponent data={trainingHistory} name="Training History">
        <div className="bg-zinc-900/50 border border-white/5 p-6 sm:p-8 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-white mb-1">Training History</h3>
            <p className="text-sm text-slate-400 mb-6">How model performance changed during training.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.5rem' }} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, bottom: -10 }} />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="recall" stroke={accentColor} dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" dot={false} strokeWidth={2}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-6 border-t border-white/10 pt-4">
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
    <div className="space-y-8 animate-fade-in">
      <section className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1 tracking-tight">Model Report</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">An overview of your model's performance and characteristics.</p>
      </section>
      
      <div className="flex justify-center mb-8">
        <div className="inline-flex items-center p-1 bg-black/40 backdrop-blur-md rounded-lg border border-white/10 shadow-inner" role="tablist">
          <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
          <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
          <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
        </div>
      </div>

      <div className="pt-4">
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