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
    <div className={`bg-white/5 border border-white/5 rounded-2xl p-6 backdrop-blur-sm ${className}`}>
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
            <Card className="flex flex-col items-center justify-center text-center min-h-[200px] border-yellow-500/20 bg-yellow-500/5">
                <AlertTriangleIcon className="w-8 h-8 text-yellow-500 mb-3" />
                <h4 className="font-semibold text-white">{name} Data Unavailable</h4>
                <p className="text-sm text-slate-400">The model did not generate data for this section.</p>
            </Card>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string; trend?: string }> = ({ label, value, tooltip, trend }) => (
    <div className="relative group text-center bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
        <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">{label}</span>
        <p className="text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">{value}</p>
        {trend && <p className="text-xs text-green-400 mt-1">{trend}</p>}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2 text-xs text-white bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            {tooltip}
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-6 py-2.5 text-sm font-medium transition-all duration-200 relative rounded-full ${
            active
                ? 'text-white bg-white/10 shadow-lg shadow-white/5'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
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
  const tooltipBackgroundColor = '#1C1C1C';
  const tooltipBorderColor = 'rgba(255, 255, 255, 0.1)';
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
    <div className="space-y-8 animate-fade-in">
       <GuardedComponent data={metrics} name="Key Metrics">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="How often the model is correct." />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Of all positive predictions, how many were correct." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Of all actual positives, how many did the model find." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="A single score balancing precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <Card>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-white">Feature Importance</h3>
                        <span className="text-xs text-slate-500 bg-white/5 px-2 py-1 rounded">Top Features</span>
                    </div>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12 }} width={120} />
                                <RechartsTooltip
                                    formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']}
                                    cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }}
                                    contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', padding: '10px' }}
                                />
                                <Bar dataKey="importance" radius={[0, 6, 6, 0]} onClick={handleFeatureClick} className="cursor-pointer">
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
                    <div className="space-y-4">
                        <button onClick={handleDownloadModel} className="w-full group flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium border border-transparent hover:border-white/10">
                            <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-400 group-hover:text-indigo-300 transition-colors"><DownloadIcon /></div>
                            Model Artifact (.pkl)
                        </button>
                        <button onClick={handleDownloadPredictions} className="w-full group flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium border border-transparent hover:border-white/10">
                            <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-400 group-hover:text-indigo-300 transition-colors"><DownloadIcon /></div>
                            Predictions (.csv)
                        </button>
                        <button onClick={handleDownloadReport} className="w-full group flex items-center gap-3 px-4 py-3 text-slate-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all duration-200 text-sm font-medium border border-transparent hover:border-white/10">
                            <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-400 group-hover:text-indigo-300 transition-colors"><DownloadIcon /></div>
                            Full Report (.json)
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
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-white mb-1">Confusion Matrix</h3>
                    <p className="text-sm text-slate-400">A breakdown of correct and incorrect predictions. Click a cell to inspect samples.</p>
                </div>
                <div className="max-w-2xl mx-auto">
                    <div className="grid grid-cols-[auto_1fr_1fr] gap-4">
                        <div />
                        <div className="text-slate-400 font-semibold text-center text-sm uppercase tracking-wide">Pred: No</div>
                        <div className="text-slate-400 font-semibold text-center text-sm uppercase tracking-wide">Pred: Yes</div>

                        <div className="text-slate-400 font-semibold flex items-center justify-end text-sm uppercase tracking-wide">Actual: No</div>
                        <div onClick={() => alert('Viewing True Negatives')} className="aspect-square bg-green-500/10 rounded-xl border border-green-500/20 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-green-500/20 hover:scale-[1.02]">
                            <div className="text-3xl font-bold text-white mb-1">{confusionMatrix.tn}</div>
                            <div className="text-xs font-bold text-green-400 uppercase tracking-wider">True Neg</div>
                        </div>
                        <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="aspect-square bg-red-500/10 rounded-xl border border-red-500/20 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-red-500/20 hover:scale-[1.02]">
                            <div className="text-3xl font-bold text-white mb-1">{confusionMatrix.fp}</div>
                            <div className="text-xs font-bold text-red-400 uppercase tracking-wider">False Pos</div>
                        </div>

                        <div className="text-slate-400 font-semibold flex items-center justify-end text-sm uppercase tracking-wide">Actual: Yes</div>
                        <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="aspect-square bg-red-500/10 rounded-xl border border-red-500/20 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-red-500/20 hover:scale-[1.02]">
                            <div className="text-3xl font-bold text-white mb-1">{confusionMatrix.fn}</div>
                            <div className="text-xs font-bold text-red-400 uppercase tracking-wider">False Neg</div>
                        </div>
                        <div onClick={() => alert('Viewing True Positives')} className="aspect-square bg-green-500/10 rounded-xl border border-green-500/20 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-green-500/20 hover:scale-[1.02]">
                            <div className="text-3xl font-bold text-white mb-1">{confusionMatrix.tp}</div>
                            <div className="text-xs font-bold text-green-400 uppercase tracking-wider">True Pos</div>
                        </div>
                    </div>
                </div>
            </Card>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <Card>
                     <h3 className="text-lg font-bold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">How well the model distinguishes classes.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', padding: '10px' }} /><Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.2} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <Card>
                     <h3 className="text-lg font-bold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-slate-400 mb-6">The trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', padding: '10px' }} /><Area type="monotone" dataKey={'precision'} stroke={secondaryColor} fill={secondaryColor} fillOpacity={0.2} strokeWidth={2} /></AreaChart></ResponsiveContainer>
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
            <h3 className="text-lg font-bold text-white mb-1">Training History</h3>
            <p className="text-sm text-slate-400 mb-6">How model performance changed during training.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', padding: '10px' }} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, bottom: -10 }} iconType="circle" />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="recall" stroke={accentColor} dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" dot={false} strokeWidth={2}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 border-t border-white/5 pt-6">
                    <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Hyperparameters</h4>
                    <div className="flex flex-wrap gap-8 text-sm">
                        <div className="flex flex-col"><span className="text-slate-500 mb-1">Epochs</span> <span className="font-mono text-white text-lg">{hyperparameters.epochs}</span></div>
                        <div className="flex flex-col"><span className="text-slate-500 mb-1">Learning Rate</span> <span className="font-mono text-white text-lg">{hyperparameters.learningRate}</span></div>
                        <div className="flex flex-col"><span className="text-slate-500 mb-1">Batch Size</span> <span className="font-mono text-white text-lg">{hyperparameters.batchSize}</span></div>
                    </div>
                </div>
            </GuardedComponent>
        </Card>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in p-2 pb-10">
      <section className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Model Report</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Detailed analysis of your model's performance.</p>
      </section>
      
      <div className="flex justify-center">
        <div className="inline-flex bg-white/5 p-1 rounded-full border border-white/5">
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
