import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, Cell, LineChart, Line, Legend, AreaChart, Area, CartesianGrid } from 'recharts';
import { type TrainingResults, type FeatureImportance } from '../types';
import DownloadIcon from './icons/DownloadIcon';
import FeatureDetailModal from './FeatureDetailModal';
import ConfusionMatrixDetailModal from './ConfusionMatrixDetailModal';
import AlertTriangleIcon from './icons/AlertTriangleIcon';
import InfoIcon from './icons/InfoIcon';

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

const Card: React.FC<{ children: React.ReactNode; className?: string; title?: string; subtitle?: string; action?: React.ReactNode }> = ({ children, className, title, subtitle, action }) => (
  <div className={`bg-zinc-900/50 backdrop-blur-md border border-white/5 rounded-2xl p-6 shadow-xl transition-all hover:border-white/10 ${className}`}>
    {(title || subtitle || action) && (
      <div className="flex items-start justify-between mb-6">
        <div>
            {title && <h3 className="text-lg font-semibold text-zinc-100 tracking-tight">{title}</h3>}
            {subtitle && <p className="text-sm text-zinc-400 mt-1 leading-relaxed">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
    )}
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
                <h4 className="font-semibold text-white">{name} Unavailable</h4>
                <p className="text-sm text-zinc-400 mt-1">No data generated for this section.</p>
            </Card>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string; trend?: string }> = ({ label, value, tooltip, trend }) => (
    <div className="relative group p-5 rounded-2xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all hover:-translate-y-0.5 shadow-sm">
        <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-zinc-400 group-hover:text-zinc-300 transition-colors">{label}</span>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <InfoIcon className="w-4 h-4 text-zinc-500" />
            </div>
        </div>
        <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
            {trend && <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded">{trend}</span>}
        </div>

        {/* Tooltip */}
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max max-w-[200px] p-2 text-xs text-zinc-300 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20 backdrop-blur-sm">
            {tooltip}
        </div>
    </div>
);

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            active
            ? 'bg-zinc-800 text-white shadow-sm ring-1 ring-white/10'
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

  const tickColor = '#71717a'; // zinc-500
  const tooltipStyle = { backgroundColor: '#18181b', borderColor: '#27272a', color: '#e4e4e7', borderRadius: '0.75rem', padding: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' };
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
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="Proportion of correct predictions." trend="+2.4%" />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Accuracy of positive predictions." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Ability to find all positive instances." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="Harmonic mean of precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <Card title="Feature Importance" subtitle="Which features impact the model most.">
                    <div style={{ width: '100%', height: 350 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 13, fontWeight: 500 }} width={140} />
                                <RechartsTooltip
                                    formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']}
                                    cursor={{ fill: 'rgba(99, 102, 241, 0.1)', radius: 4 }}
                                    contentStyle={tooltipStyle}
                                    itemStyle={{ color: '#818cf8' }}
                                />
                                <Bar dataKey="importance" radius={[0, 6, 6, 0]} barSize={24} onClick={handleFeatureClick} className="cursor-pointer transition-all hover:opacity-80">
                                    {featureImportance.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index < 3 ? '#6366f1' : '#3f3f46'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
              </GuardedComponent>
            </div>

            <div className="space-y-8">
                <Card title="Downloads" subtitle="Export your model and data.">
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all group border border-transparent hover:border-white/10">
                            <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors"><DownloadIcon className="w-4 h-4"/></div>
                            <span className="text-sm font-medium">Model (.pkl)</span>
                        </button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all group border border-transparent hover:border-white/10">
                            <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors"><DownloadIcon className="w-4 h-4"/></div>
                            <span className="text-sm font-medium">Predictions (.csv)</span>
                        </button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all group border border-transparent hover:border-white/10">
                            <div className="p-2 bg-zinc-800 rounded-lg group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors"><DownloadIcon className="w-4 h-4"/></div>
                            <span className="text-sm font-medium">Report (.json)</span>
                        </button>
                    </div>
                </Card>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <Card title="Confusion Matrix" subtitle="Breakdown of correct and incorrect predictions.">
                <div className="mt-4 inline-grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-3 items-center text-sm font-sans bg-zinc-900/50 p-4 rounded-xl border border-white/5 mx-auto">
                    <div />
                    <div className="text-zinc-500 font-semibold text-center p-2 text-xs uppercase tracking-wider">Predicted: No</div>
                    <div className="text-zinc-500 font-semibold text-center p-2 text-xs uppercase tracking-wider">Predicted: Yes</div>
                    
                    <div className="text-zinc-500 font-semibold p-2 pr-4 text-right uppercase tracking-wider text-xs rotate-180 [writing-mode:vertical-lr]">Actual: No</div>
                    <div className="bg-emerald-500/10 p-6 rounded-xl border border-emerald-500/20 flex flex-col items-center justify-center transition-transform hover:scale-105 cursor-default">
                        <div className="text-2xl font-bold text-emerald-400">{confusionMatrix.tn}</div>
                        <div className="text-[10px] uppercase font-bold text-emerald-500/60 mt-1">True Neg</div>
                    </div>
                    <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="bg-rose-500/10 p-6 rounded-xl border border-rose-500/20 flex flex-col items-center justify-center cursor-pointer transition-transform hover:scale-105 hover:bg-rose-500/15">
                        <div className="text-2xl font-bold text-rose-400">{confusionMatrix.fp}</div>
                        <div className="text-[10px] uppercase font-bold text-rose-500/60 mt-1">False Pos</div>
                    </div>
                    
                    <div className="text-zinc-500 font-semibold p-2 pr-4 text-right uppercase tracking-wider text-xs rotate-180 [writing-mode:vertical-lr]">Actual: Yes</div>
                    <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="bg-rose-500/10 p-6 rounded-xl border border-rose-500/20 flex flex-col items-center justify-center cursor-pointer transition-transform hover:scale-105 hover:bg-rose-500/15">
                        <div className="text-2xl font-bold text-rose-400">{confusionMatrix.fn}</div>
                        <div className="text-[10px] uppercase font-bold text-rose-500/60 mt-1">False Neg</div>
                    </div>
                    <div className="bg-emerald-500/10 p-6 rounded-xl border border-emerald-500/20 flex flex-col items-center justify-center transition-transform hover:scale-105 cursor-default">
                        <div className="text-2xl font-bold text-emerald-400">{confusionMatrix.tp}</div>
                        <div className="text-[10px] uppercase font-bold text-emerald-500/60 mt-1">True Pos</div>
                    </div>
                </div>
            </Card>
        </GuardedComponent>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <Card title="ROC Curve" subtitle="Model capability to distinguish classes.">
                     <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <AreaChart data={rocCurve} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                                <defs>
                                    <linearGradient id="colorRoc" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={accentColor} stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor={accentColor} stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                                <XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -5, fill: tickColor, fontSize: 10 }} />
                                <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={tooltipStyle} itemStyle={{ color: '#a5b4fc' }} />
                                <Area type="monotone" dataKey={'tpr'} stroke={accentColor} strokeWidth={2} fillOpacity={1} fill="url(#colorRoc)" name="True Positive Rate" />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </Card>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <Card title="Precision-Recall Curve" subtitle="Trade-off between precision and recall.">
                     <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <AreaChart data={prCurve} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
                                <defs>
                                    <linearGradient id="colorPr" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                                <XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} label={{ value: 'Recall', position: 'insideBottom', offset: -5, fill: tickColor, fontSize: 10 }} />
                                <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={tooltipStyle} itemStyle={{ color: '#c4b5fd' }} />
                                <Area type="monotone" dataKey={'precision'} stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorPr)" name="Precision" />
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
        <Card title="Training History" subtitle="Performance metrics over epochs.">
            <div style={{ width: '100%', height: 400 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 20, right: 30, left: -10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} label={{ value: 'Epoch', position: 'insideBottom', offset: -5, fill: tickColor, fontSize: 10 }} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={tooltipStyle} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="recall" stroke="#3B82F6" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" dot={false} strokeWidth={2} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 pt-6 border-t border-white/5">
                    <h4 className="font-semibold text-zinc-300 mb-4 text-sm uppercase tracking-wider">Hyperparameters</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-zinc-950/50 p-3 rounded-lg border border-white/5 flex items-center justify-between">
                            <span className="text-zinc-500 text-sm">Epochs</span>
                            <span className="font-mono text-zinc-200 font-bold">{hyperparameters.epochs}</span>
                        </div>
                        <div className="bg-zinc-950/50 p-3 rounded-lg border border-white/5 flex items-center justify-between">
                            <span className="text-zinc-500 text-sm">Learning Rate</span>
                            <span className="font-mono text-zinc-200 font-bold">{hyperparameters.learningRate}</span>
                        </div>
                        <div className="bg-zinc-950/50 p-3 rounded-lg border border-white/5 flex items-center justify-between">
                            <span className="text-zinc-500 text-sm">Batch Size</span>
                            <span className="font-mono text-zinc-200 font-bold">{hyperparameters.batchSize}</span>
                        </div>
                    </div>
                </div>
            </GuardedComponent>
        </Card>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <section className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-white tracking-tight">Model Report</h2>
            <p className="text-zinc-400 text-sm mt-1">Performance analysis and insights.</p>
          </section>

          <div className="flex p-1 bg-zinc-900/50 rounded-lg border border-white/10 w-max backdrop-blur-sm">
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