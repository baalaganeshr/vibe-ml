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
    <div className={`bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-xl p-6 ${className}`}>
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
            <Card className="flex flex-col items-center justify-center text-center h-full min-h-[200px] border-dashed border-white/10 bg-transparent">
                <AlertTriangleIcon className="w-8 h-8 text-amber-500/50 mb-3" />
                <h4 className="font-semibold text-slate-300">{name} Unavailable</h4>
                <p className="text-sm text-slate-500">No data generated for this section.</p>
            </Card>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string; trend?: 'up' | 'down' | 'neutral' }> = ({ label, value, tooltip }) => (
    <Card className="relative group text-center p-5 hover:bg-zinc-800/50 transition-colors">
        <span className="text-sm font-medium text-slate-400 uppercase tracking-wider text-[10px]">{label}</span>
        <p className="text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">{value}</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2 text-xs text-slate-200 bg-zinc-800 border border-white/10 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
            {tooltip}
        </div>
    </Card>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
            active
            ? 'bg-zinc-700 text-white shadow-sm ring-1 ring-white/10'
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

  const tickColor = '#94a3b8'; // slate-400
  const tooltipStyle = {
      backgroundColor: '#18181b', // zinc-900
      borderColor: 'rgba(255, 255, 255, 0.1)',
      color: '#e2e8f0', // slate-200
      borderRadius: '0.5rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
  };

  const colors = {
      primary: '#6366f1', // indigo-500
      success: '#10b981', // emerald-500
      warning: '#f59e0b', // amber-500
      danger: '#f43f5e', // rose-500
      info: '#3b82f6',   // blue-500
      purple: '#8b5cf6'  // violet-500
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <Card>
                    <h3 className="text-lg font-bold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12 }} width={120} />
                                <RechartsTooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} contentStyle={tooltipStyle} />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={index < 3 ? colors.primary : '#3f3f46'} />))}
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
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-all border border-transparent hover:border-white/5 text-sm font-medium group"><DownloadIcon className="text-slate-500 group-hover:text-indigo-400 transition-colors" /> Model (.pkl)</button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-all border border-transparent hover:border-white/5 text-sm font-medium group"><DownloadIcon className="text-slate-500 group-hover:text-indigo-400 transition-colors" /> Predictions (.csv)</button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 rounded-lg bg-white/5 hover:bg-white/10 hover:text-white transition-all border border-transparent hover:border-white/5 text-sm font-medium group"><DownloadIcon className="text-slate-500 group-hover:text-indigo-400 transition-colors" /> Report (.json)</button>
                    </div>
            </Card>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <Card className="flex flex-col items-center">
                <div className="text-center mb-6">
                    <h3 className="text-lg font-bold text-white mb-1">Confusion Matrix</h3>
                    <p className="text-sm text-slate-400">Predicted vs. Actual values</p>
                </div>

                <div className="grid grid-cols-[auto_1fr_1fr] gap-4 p-4 rounded-2xl bg-black/20 border border-white/5">
                    {/* Headers */}
                    <div />
                    <div className="text-center pb-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Predicted No</span>
                    </div>
                    <div className="text-center pb-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Predicted Yes</span>
                    </div>

                    {/* Row 1: Actual No */}
                    <div className="flex items-center justify-end pr-2">
                         <span className="text-xs font-bold text-slate-500 uppercase tracking-wider rotate-[-90deg] sm:rotate-0 whitespace-nowrap">Actual No</span>
                    </div>
                    
                    <button
                        onClick={() => alert('True Negatives: Correctly predicted No')}
                        className="group relative flex flex-col items-center justify-center p-4 sm:p-8 rounded-xl bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/10 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        aria-label={`True Negatives: ${confusionMatrix.tn}`}
                    >
                        <span className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-1">{confusionMatrix.tn}</span>
                        <span className="text-[10px] sm:text-xs font-medium text-emerald-500/70 uppercase tracking-wide">True Negative</span>
                    </button>
                    
                    <button
                        onClick={() => handleConfusionClick('False Positives', mockFalsePositives)}
                        className="group relative flex flex-col items-center justify-center p-4 sm:p-8 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                        aria-label={`False Positives: ${confusionMatrix.fp}`}
                    >
                        <span className="text-2xl sm:text-3xl font-bold text-rose-400 mb-1">{confusionMatrix.fp}</span>
                        <span className="text-[10px] sm:text-xs font-medium text-rose-500/70 uppercase tracking-wide">False Positive</span>
                    </button>

                    {/* Row 2: Actual Yes */}
                    <div className="flex items-center justify-end pr-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider rotate-[-90deg] sm:rotate-0 whitespace-nowrap">Actual Yes</span>
                    </div>

                    <button
                        onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)}
                        className="group relative flex flex-col items-center justify-center p-4 sm:p-8 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-rose-500/50"
                        aria-label={`False Negatives: ${confusionMatrix.fn}`}
                    >
                        <span className="text-2xl sm:text-3xl font-bold text-rose-400 mb-1">{confusionMatrix.fn}</span>
                        <span className="text-[10px] sm:text-xs font-medium text-rose-500/70 uppercase tracking-wide">False Negative</span>
                    </button>

                    <button
                        onClick={() => alert('True Positives: Correctly predicted Yes')}
                        className="group relative flex flex-col items-center justify-center p-4 sm:p-8 rounded-xl bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-500/10 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        aria-label={`True Positives: ${confusionMatrix.tp}`}
                    >
                        <span className="text-2xl sm:text-3xl font-bold text-emerald-400 mb-1">{confusionMatrix.tp}</span>
                        <span className="text-[10px] sm:text-xs font-medium text-emerald-500/70 uppercase tracking-wide">True Positive</span>
                    </button>
                </div>
            </Card>
        </GuardedComponent>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <Card>
                     <h3 className="text-lg font-bold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">True Positive Rate vs. False Positive Rate</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey={'tpr'} stroke={colors.primary} fill={colors.primary} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <Card>
                     <h3 className="text-lg font-bold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">Precision vs. Recall trade-off</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey={'precision'} stroke={colors.purple} fill={colors.purple} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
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
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-white mb-1">Training History</h3>
                    <p className="text-sm text-slate-400">Metrics over {hyperparameters.epochs} epochs</p>
                </div>
                <div className="text-right text-xs text-slate-500">
                    <div>Batch Size: <span className="text-slate-300 font-mono">{hyperparameters.batchSize}</span></div>
                    <div>LR: <span className="text-slate-300 font-mono">{hyperparameters.learningRate}</span></div>
                </div>
            </div>

            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, paddingTop: '20px' }} iconType="circle" />
                  <Line type="monotone" dataKey="accuracy" stroke={colors.success} dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                  <Line type="monotone" dataKey="precision" stroke={colors.purple} dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                  <Line type="monotone" dataKey="recall" stroke={colors.info} dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                  <Line type="monotone" dataKey="f1" stroke={colors.warning} dot={false} strokeWidth={2} activeDot={{ r: 6 }}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
        </Card>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <section className="text-center pt-8">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Model Evaluation</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">Comprehensive analysis of model performance</p>
      </section>
      
      <div className="flex justify-center">
        <div className="bg-white/5 p-1 rounded-lg inline-flex">
            <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
            <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
            <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
        </div>
      </div>

      <div className="px-4 sm:px-8">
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