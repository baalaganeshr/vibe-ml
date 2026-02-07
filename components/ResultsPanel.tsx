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
    <div className="relative group text-center bg-white/5 border border-white/5 hover:bg-white/10 transition-colors p-4 rounded-xl cursor-default">
        <span className="text-sm text-slate-400">{label}</span>
        <p className="text-2xl sm:text-3xl font-bold text-white mt-1">{value}</p>
        <div className="absolute bottom-full mb-2 w-max max-w-xs p-2 text-xs text-white bg-slate-800 border border-slate-700 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            {tooltip}
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium transition-colors relative ${
            active ? 'text-white' : 'text-slate-400 hover:text-white'
        }`}
    >
        {children}
        {active && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full"></div>}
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
                <div className="bg-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-bold text-white mb-4">Feature Importance</h3>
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
            <div className="bg-white/5 p-6 rounded-xl">
                 <h3 className="text-lg font-bold text-white mb-4">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-2 px-3 py-2 text-slate-300 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm"><DownloadIcon /> Model (.pkl)</button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-2 px-3 py-2 text-slate-300 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm"><DownloadIcon /> Predictions (.csv)</button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-2 px-3 py-2 text-slate-300 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm"><DownloadIcon /> Report (.json)</button>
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
                <div className="w-full max-w-2xl bg-black/20 p-4 rounded-xl border border-white/5">
                    <div className="grid grid-cols-[auto_1fr_1fr] gap-4 text-sm">
                        {/* Header Row */}
                        <div className="font-semibold text-slate-400 flex items-end justify-end pb-2 border-b border-white/5">
                            Actual \ Predicted
                        </div>
                        <div className="font-semibold text-slate-300 text-center pb-2 border-b border-white/5">
                            Negative (0)
                        </div>
                        <div className="font-semibold text-slate-300 text-center pb-2 border-b border-white/5">
                            Positive (1)
                        </div>

                        {/* Row 1: Actual Negative */}
                        <div className="font-semibold text-slate-300 flex items-center justify-end pr-4 border-r border-white/5">
                            Negative (0)
                        </div>
                        <button
                            onClick={() => alert('Viewing True Negatives')}
                            className="bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all rounded-lg p-4 text-center group"
                        >
                            <div className="text-2xl font-bold text-emerald-400 group-hover:scale-110 transition-transform">{confusionMatrix.tn}</div>
                            <div className="text-xs text-emerald-500/70 font-medium mt-1">True Negative</div>
                        </button>
                        <button
                            onClick={() => handleConfusionClick('False Positives', mockFalsePositives)}
                            className="bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-all rounded-lg p-4 text-center group"
                        >
                            <div className="text-2xl font-bold text-rose-400 group-hover:scale-110 transition-transform">{confusionMatrix.fp}</div>
                            <div className="text-xs text-rose-500/70 font-medium mt-1">False Positive</div>
                        </button>

                        {/* Row 2: Actual Positive */}
                        <div className="font-semibold text-slate-300 flex items-center justify-end pr-4 border-r border-white/5">
                            Positive (1)
                        </div>
                        <button
                            onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)}
                            className="bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-all rounded-lg p-4 text-center group"
                        >
                            <div className="text-2xl font-bold text-rose-400 group-hover:scale-110 transition-transform">{confusionMatrix.fn}</div>
                            <div className="text-xs text-rose-500/70 font-medium mt-1">False Negative</div>
                        </button>
                        <button
                            onClick={() => alert('Viewing True Positives')}
                            className="bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all rounded-lg p-4 text-center group"
                        >
                            <div className="text-2xl font-bold text-emerald-400 group-hover:scale-110 transition-transform">{confusionMatrix.tp}</div>
                            <div className="text-xs text-emerald-500/70 font-medium mt-1">True Positive</div>
                        </button>
                    </div>
                </div>
            </div>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-white/5 p-6 rounded-xl">
                     <h3 className="text-lg font-bold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-slate-400 mb-4">How well the model distinguishes classes.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -30 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.5rem' }} /><Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.2} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-white/5 p-6 rounded-xl">
                     <h3 className="text-lg font-bold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-slate-400 mb-4">The trade-off between precision and recall.</p>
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
        <div className="bg-white/5 p-6 rounded-xl">
            <h3 className="text-lg font-bold text-white mb-1">Training History</h3>
            <p className="text-sm text-slate-400 mb-4">How model performance changed during training.</p>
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
      
      <div className="flex items-center justify-center space-x-2 border-b border-white/10">
        <TabButton active={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>Summary</TabButton>
        <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')}>Performance</TabButton>
        <TabButton active={activeTab === 'training'} onClick={() => setActiveTab('training')}>Training</TabButton>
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