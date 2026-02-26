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
            <div className="bg-zinc-900/30 backdrop-blur-md p-6 rounded-xl flex flex-col items-center justify-center text-center h-full min-h-[200px] border border-amber-500/20">
                <AlertTriangleIcon className="w-8 h-8 text-amber-500 mb-3" />
                <h4 className="font-semibold text-zinc-200">{name} Data Unavailable</h4>
                <p className="text-sm text-zinc-500">The model did not generate data for this section.</p>
            </div>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string }> = ({ label, value, tooltip }) => (
    <div className="relative group text-center bg-zinc-900/50 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-sm hover:border-indigo-500/20 transition-all">
        <span className="text-xs uppercase tracking-wider font-medium text-zinc-500">{label}</span>
        <p className="text-3xl sm:text-4xl font-bold text-zinc-100 mt-2 bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">{value}</p>
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-xs p-2 text-xs text-zinc-200 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
            {tooltip}
        </div>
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

  const tickColor = '#a1a1aa'; // zinc-400
  const tooltipBackgroundColor = '#18181b'; // zinc-950
  const tooltipBorderColor = 'rgba(255, 255, 255, 0.1)';
  const primaryColor = '#6366f1'; // indigo-500
  const successColor = '#10b981'; // emerald-500
  const warningColor = '#f59e0b'; // amber-500
  const errorColor = '#f43f5e'; // rose-500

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
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="How often the model is correct." />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Of all positive predictions, how many were correct." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Of all actual positives, how many did the model find." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="A single score balancing precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <div className="bg-zinc-900/50 backdrop-blur-md p-6 rounded-2xl border border-white/5 h-full">
                    <h3 className="text-lg font-bold text-zinc-100 mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }} width={140} />
                                <RechartsTooltip formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']} cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }} contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem', padding: '10px' }} />
                                <Bar dataKey="importance" radius={[0, 6, 6, 0]} onClick={handleFeatureClick} className="cursor-pointer hover:opacity-80 transition-opacity">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={primaryColor} />))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
              </GuardedComponent>
            </div>
            <div className="bg-zinc-900/50 backdrop-blur-md p-6 rounded-2xl border border-white/5 h-full">
                 <h3 className="text-lg font-bold text-zinc-100 mb-6">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/5"><DownloadIcon className="w-5 h-5" /> Model (.pkl)</button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/5"><DownloadIcon className="w-5 h-5" /> Predictions (.csv)</button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/5"><DownloadIcon className="w-5 h-5" /> Report (.json)</button>
                    </div>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-8 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <div className="bg-zinc-900/50 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-white/5">
                <div className="mb-6">
                    <h3 className="text-xl font-bold text-zinc-100 mb-2">Confusion Matrix</h3>
                    <p className="text-sm text-zinc-400">Breakdown of correct (diagonal) and incorrect predictions.</p>
                </div>

                <div className="w-full max-w-2xl mx-auto">
                    <div className="grid grid-cols-[auto_1fr_1fr] gap-2 md:gap-4">
                        <div />
                        <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider text-center pb-2">Predicted No</div>
                        <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider text-center pb-2">Predicted Yes</div>

                        <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider text-right pr-4 flex items-center justify-end">Actual No</div>
                        <div onClick={() => alert('Viewing True Negatives')} className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 text-center cursor-pointer hover:bg-emerald-500/20 transition-colors group">
                            <div className="text-3xl font-bold text-emerald-100 group-hover:scale-110 transition-transform">{confusionMatrix.tn}</div>
                            <div className="text-[10px] uppercase tracking-wider text-emerald-400/80 mt-1 font-medium">True Negative</div>
                        </div>
                        <div onClick={() => handleConfusionClick('False Positives', mockFalsePositives)} className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-6 text-center cursor-pointer hover:bg-rose-500/20 transition-colors group">
                            <div className="text-3xl font-bold text-rose-100 group-hover:scale-110 transition-transform">{confusionMatrix.fp}</div>
                            <div className="text-[10px] uppercase tracking-wider text-rose-400/80 mt-1 font-medium">False Positive</div>
                        </div>

                        <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider text-right pr-4 flex items-center justify-end">Actual Yes</div>
                        <div onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)} className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-6 text-center cursor-pointer hover:bg-rose-500/20 transition-colors group">
                            <div className="text-3xl font-bold text-rose-100 group-hover:scale-110 transition-transform">{confusionMatrix.fn}</div>
                            <div className="text-[10px] uppercase tracking-wider text-rose-400/80 mt-1 font-medium">False Negative</div>
                        </div>
                        <div onClick={() => alert('Viewing True Positives')} className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 text-center cursor-pointer hover:bg-emerald-500/20 transition-colors group">
                            <div className="text-3xl font-bold text-emerald-100 group-hover:scale-110 transition-transform">{confusionMatrix.tp}</div>
                            <div className="text-[10px] uppercase tracking-wider text-emerald-400/80 mt-1 font-medium">True Positive</div>
                        </div>
                    </div>
                </div>
            </div>
        </GuardedComponent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-zinc-900/50 backdrop-blur-md p-6 rounded-2xl border border-white/5 h-full">
                     <h3 className="text-lg font-bold text-zinc-100 mb-1">ROC Curve</h3>
                     <p className="text-sm text-zinc-500 mb-6">Performance across all classification thresholds.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem' }} /><Area type="monotone" dataKey={'tpr'} stroke={primaryColor} fill={primaryColor} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-zinc-900/50 backdrop-blur-md p-6 rounded-2xl border border-white/5 h-full">
                     <h3 className="text-lg font-bold text-zinc-100 mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-zinc-500 mb-6">Trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer><AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}><XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} /><RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem' }} /><Area type="monotone" dataKey={'precision'} stroke={primaryColor} fill={primaryColor} fillOpacity={0.1} strokeWidth={2} /></AreaChart></ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in">
      <GuardedComponent data={trainingHistory} name="Training History">
        <div className="bg-zinc-900/50 backdrop-blur-md p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold text-zinc-100 mb-1">Training History</h3>
            <p className="text-sm text-zinc-500 mb-6">Metric progression over epochs.</p>
            <div style={{ width: '100%', height: 350 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={{ backgroundColor: tooltipBackgroundColor, borderColor: tooltipBorderColor, color: tickColor, borderRadius: '0.75rem' }} formatter={(value: number) => value.toFixed(3)} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, bottom: -10 }} />
                  <Line type="monotone" dataKey="accuracy" name="Accuracy" stroke={successColor} dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="precision" name="Precision" stroke="#8B5CF6" dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="recall" name="Recall" stroke={primaryColor} dot={false} strokeWidth={2}/>
                  <Line type="monotone" dataKey="f1" name="F1 Score" stroke={warningColor} dot={false} strokeWidth={2}/>
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 border-t border-white/5 pt-6">
                    <h4 className="font-semibold text-zinc-200 mb-4">Hyperparameters</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                        <div className="bg-white/5 rounded-lg p-3 border border-white/5"><span className="text-zinc-500 block text-xs uppercase mb-1">Epochs</span> <span className="font-mono text-zinc-200 text-lg">{hyperparameters.epochs}</span></div>
                        <div className="bg-white/5 rounded-lg p-3 border border-white/5"><span className="text-zinc-500 block text-xs uppercase mb-1">Learning Rate</span> <span className="font-mono text-zinc-200 text-lg">{hyperparameters.learningRate}</span></div>
                        <div className="bg-white/5 rounded-lg p-3 border border-white/5"><span className="text-zinc-500 block text-xs uppercase mb-1">Batch Size</span> <span className="font-mono text-zinc-200 text-lg">{hyperparameters.batchSize}</span></div>
                    </div>
                </div>
            </GuardedComponent>
        </div>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pt-24 pb-12 px-4 sm:px-8 max-w-7xl mx-auto">
      <section className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-2 tracking-tight">Model Report</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Performance metrics and insights for your trained model.</p>
      </section>
      
      <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 bg-zinc-900/80 backdrop-blur-md rounded-xl border border-white/5 shadow-inner">
            {['summary', 'performance', 'training'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                        activeTab === tab
                        ? 'bg-zinc-800 text-white shadow-sm ring-1 ring-white/10'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                    }`}
                >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
            ))}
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
