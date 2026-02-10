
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
    <div className={`bg-zinc-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-6 shadow-sm ${className}`}>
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
                <h4 className="font-semibold text-zinc-200">{name} Data Unavailable</h4>
                <p className="text-sm text-zinc-500">The model did not generate data for this section.</p>
            </Card>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string }> = ({ label, value, tooltip }) => (
    <Card className="relative group text-center !p-5 hover:bg-zinc-800/50 transition-colors cursor-default">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{label}</span>
        <p className="text-3xl font-bold text-zinc-100 mt-2 tracking-tight">{value}</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px] p-2 text-xs text-zinc-300 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
            {tooltip}
        </div>
    </Card>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            active ? 'bg-zinc-700 text-white shadow-sm ring-1 ring-white/5' : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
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

  const tickColor = '#71717a'; // zinc-500
  const tooltipBackgroundColor = '#18181b'; // zinc-900
  const tooltipBorderColor = '#27272a'; // zinc-800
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
                <Card>
                    <h3 className="text-lg font-bold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12 }} width={120} />
                                <RechartsTooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']} cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }} contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: '#e4e4e7', borderRadius: '0.5rem' }} />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer hover:opacity-80 transition-opacity">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={accentColor} />))}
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
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 hover:text-white transition-all text-sm group border border-transparent hover:border-zinc-700">
                            <DownloadIcon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" /> Model (.pkl)
                        </button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 hover:text-white transition-all text-sm group border border-transparent hover:border-zinc-700">
                            <DownloadIcon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" /> Predictions (.csv)
                        </button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-zinc-800/50 hover:bg-zinc-800 hover:text-white transition-all text-sm group border border-transparent hover:border-zinc-700">
                            <DownloadIcon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" /> Report (.json)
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
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-2">Confusion Matrix</h3>
                        <p className="text-sm text-zinc-400 mb-6">A breakdown of correct and incorrect predictions. Click a cell to inspect specific samples.</p>

                        <div className="inline-grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-3 items-center text-sm font-medium">
                            {/* Header Row */}
                            <div />
                            <div className="text-zinc-500 text-center pb-2 text-xs uppercase tracking-wide">Predicted: No</div>
                            <div className="text-zinc-500 text-center pb-2 text-xs uppercase tracking-wide">Predicted: Yes</div>

                            {/* Row 1 */}
                            <div className="text-zinc-500 pr-4 text-right text-xs uppercase tracking-wide whitespace-nowrap">Actual: No</div>
                            <div onClick={() => alert('Viewing True Negatives')} className="h-24 w-full flex flex-col items-center justify-center bg-zinc-800/50 rounded-xl border border-zinc-700/50 cursor-pointer hover:bg-zinc-800 transition-colors group">
                                <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform">{confusionMatrix.tn}</div>
                                <div className="text-xs text-zinc-500 mt-1">True Negative</div>
                            </div>
                            <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="h-24 w-full flex flex-col items-center justify-center bg-red-500/5 rounded-xl border border-red-500/10 cursor-pointer hover:bg-red-500/10 transition-colors group">
                                <div className="text-2xl font-bold text-red-200 group-hover:scale-110 transition-transform">{confusionMatrix.fp}</div>
                                <div className="text-xs text-red-400/70 mt-1">False Positive</div>
                            </div>

                            {/* Row 2 */}
                            <div className="text-zinc-500 pr-4 text-right text-xs uppercase tracking-wide whitespace-nowrap">Actual: Yes</div>
                            <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="h-24 w-full flex flex-col items-center justify-center bg-red-500/5 rounded-xl border border-red-500/10 cursor-pointer hover:bg-red-500/10 transition-colors group">
                                <div className="text-2xl font-bold text-red-200 group-hover:scale-110 transition-transform">{confusionMatrix.fn}</div>
                                <div className="text-xs text-red-400/70 mt-1">False Negative</div>
                            </div>
                            <div onClick={() => alert('Viewing True Positives')} className="h-24 w-full flex flex-col items-center justify-center bg-indigo-500/10 rounded-xl border border-indigo-500/20 cursor-pointer hover:bg-indigo-500/20 transition-colors group">
                                <div className="text-2xl font-bold text-indigo-200 group-hover:scale-110 transition-transform">{confusionMatrix.tp}</div>
                                <div className="text-xs text-indigo-400/70 mt-1">True Positive</div>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <Card>
                     <h3 className="text-lg font-bold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-zinc-400 mb-6">How well the model distinguishes classes.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: '#e4e4e7', borderRadius: '0.5rem' }} /><Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <Card>
                     <h3 className="text-lg font-bold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-zinc-400 mb-6">The trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: '#e4e4e7', borderRadius: '0.5rem' }} /><Area type="monotone" dataKey={'precision'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in space-y-8">
      <GuardedComponent data={trainingHistory} name="Training History">
        <Card>
            <h3 className="text-lg font-bold text-white mb-1">Training History</h3>
            <p className="text-sm text-zinc-400 mb-6">Performance metrics over time.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: '#e4e4e7', borderRadius: '0.5rem' }} formatter={(value: number) => value.toFixed(3)} />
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
                    <div className="flex flex-col sm:flex-row sm:space-x-8 space-y-2 sm:space-y-0 text-sm">
                        <div className="flex items-center gap-2"><span className="text-zinc-500">Epochs:</span> <span className="font-mono text-zinc-200 bg-zinc-800 px-2 py-0.5 rounded">{hyperparameters.epochs}</span></div>
                        <div className="flex items-center gap-2"><span className="text-zinc-500">Learning Rate:</span> <span className="font-mono text-zinc-200 bg-zinc-800 px-2 py-0.5 rounded">{hyperparameters.learningRate}</span></div>
                        <div className="flex items-center gap-2"><span className="text-zinc-500">Batch Size:</span> <span className="font-mono text-zinc-200 bg-zinc-800 px-2 py-0.5 rounded">{hyperparameters.batchSize}</span></div>
                    </div>
                </div>
            </GuardedComponent>
        </Card>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <section className="text-center py-8">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Model Report</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">Comprehensive analysis of model performance.</p>
      </section>
      
      <div className="flex justify-center mb-8">
          <div className="inline-flex items-center p-1 bg-zinc-800/50 backdrop-blur rounded-xl border border-white/5">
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
