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
            <div className="bg-zinc-900/50 p-6 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[200px] border border-white/5">
                <AlertTriangleIcon className="w-8 h-8 text-yellow-500/50 mb-3" />
                <h4 className="font-semibold text-white">Data Unavailable</h4>
                <p className="text-sm text-zinc-500">The model did not generate data for {name}.</p>
            </div>
        );
    }
    return <>{children}</>;
};

const MetricDisplay: React.FC<{ label: string; value: string; tooltip: string }> = ({ label, value, tooltip }) => (
    <div className="relative group text-center bg-zinc-900/50 border border-white/5 p-6 rounded-2xl shadow-sm hover:bg-zinc-900 transition-colors">
        <span className="text-sm font-medium text-zinc-400 uppercase tracking-wide">{label}</span>
        <p className="text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">{value}</p>
        <div className="absolute bottom-full mb-2 w-max max-w-xs p-2.5 text-xs font-medium text-zinc-200 bg-zinc-800 border border-zinc-700/50 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10 left-1/2 -translate-x-1/2">
            {tooltip}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-zinc-800 rotate-45 border-b border-r border-zinc-700/50"></div>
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
  const tooltipStyle = { backgroundColor: '#18181b', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px', color: '#f4f4f5', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' };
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
            <MetricDisplay label="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} tooltip="How often the model is correct." />
            <MetricDisplay label="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} tooltip="Of all positive predictions, how many were correct." />
            <MetricDisplay label="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} tooltip="Of all actual positives, how many did the model find." />
            <MetricDisplay label="F1 Score" value={metrics.f1.toFixed(2)} tooltip="A single score balancing precision and recall."/>
        </div>
       </GuardedComponent>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <GuardedComponent data={featureImportance} name="Feature Importance">
                <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl h-full">
                    <h3 className="text-lg font-semibold text-white mb-6">Feature Importance</h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart layout="vertical" data={featureImportance.slice().reverse()} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="feature" type="category" tickLine={false} axisLine={false} tick={{ fill: tickColor, fontSize: 12 }} width={120} />
                                <RechartsTooltip
                                    formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']}
                                    cursor={{ fill: 'rgba(99, 102, 241, 0.1)' }}
                                    contentStyle={tooltipStyle}
                                    itemStyle={{ color: '#e4e4e7' }}
                                />
                                <Bar dataKey="importance" radius={[0, 4, 4, 0]} onClick={handleFeatureClick} className="cursor-pointer">
                                    {featureImportance.map((entry, index) => (<Cell key={`cell-${index}`} fill={index < 3 ? accentColor : '#3f3f46'} />))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
              </GuardedComponent>
            </div>
            <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
                 <h3 className="text-lg font-semibold text-white mb-6">Downloads</h3>
                    <div className="space-y-3">
                        <button onClick={handleDownloadModel} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/10"><DownloadIcon className="w-4 h-4" /> Model (.pkl)</button>
                        <button onClick={handleDownloadPredictions} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/10"><DownloadIcon className="w-4 h-4" /> Predictions (.csv)</button>
                        <button onClick={handleDownloadReport} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 rounded-xl bg-white/5 hover:bg-white/10 hover:text-white transition-all text-sm font-medium border border-transparent hover:border-white/10"><DownloadIcon className="w-4 h-4" /> Report (.json)</button>
                    </div>
            </div>
        </div>
    </div>
  );
  
  const renderPerformance = () => (
    <div className="space-y-6 animate-fade-in">
        <GuardedComponent data={confusionMatrix} name="Confusion Matrix">
            <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h3 className="text-lg font-semibold text-white">Confusion Matrix</h3>
                        <p className="text-sm text-zinc-500 mt-1">Breakdown of correct and incorrect predictions.</p>
                    </div>
                </div>

                <div className="grid grid-cols-[auto_1fr_1fr] gap-4 max-w-2xl mx-auto">
                    {/* Headers */}
                    <div className="row-start-2 flex items-center justify-center font-medium text-zinc-400 -rotate-90 origin-center translate-y-4">Actual</div>
                    <div className="col-start-2 text-center font-medium text-zinc-400 pb-2">Predicted: No</div>
                    <div className="col-start-3 text-center font-medium text-zinc-400 pb-2">Predicted: Yes</div>

                    {/* Row 1 */}
                    <div className="row-start-2 flex items-center justify-end pr-4 font-medium text-zinc-400">No</div>

                    <button
                        onClick={() => alert('Viewing True Negatives')}
                        className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl hover:bg-emerald-500/20 transition-colors group text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ring-offset-2 ring-offset-black"
                    >
                        <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform">{confusionMatrix.tn}</div>
                        <div className="text-xs font-medium text-emerald-400 mt-1 uppercase tracking-wider">True Neg</div>
                    </button>
                    
                    <button
                        onClick={() => handleConfusionClick('False Positives', mockFalsePositives)}
                        className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-xl hover:bg-rose-500/20 transition-colors group text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ring-offset-2 ring-offset-black"
                    >
                        <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform">{confusionMatrix.fp}</div>
                        <div className="text-xs font-medium text-rose-400 mt-1 uppercase tracking-wider">False Pos</div>
                    </button>
                    
                    {/* Row 2 */}
                    <div className="row-start-3 flex items-center justify-end pr-4 font-medium text-zinc-400">Yes</div>

                    <button
                        onClick={() => handleConfusionClick('False Negatives', mockFalseNegatives)}
                        className="bg-rose-500/10 border border-rose-500/20 p-6 rounded-xl hover:bg-rose-500/20 transition-colors group text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ring-offset-2 ring-offset-black"
                    >
                        <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform">{confusionMatrix.fn}</div>
                        <div className="text-xs font-medium text-rose-400 mt-1 uppercase tracking-wider">False Neg</div>
                    </button>

                    <button
                        onClick={() => alert('Viewing True Positives')}
                        className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-xl hover:bg-emerald-500/20 transition-colors group text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ring-offset-2 ring-offset-black"
                    >
                        <div className="text-2xl font-bold text-white group-hover:scale-110 transition-transform">{confusionMatrix.tp}</div>
                        <div className="text-xs font-medium text-emerald-400 mt-1 uppercase tracking-wider">True Pos</div>
                    </button>
                </div>
            </div>
        </GuardedComponent>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GuardedComponent data={rocCurve} name="ROC Curve">
                <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl h-[350px]">
                     <h3 className="text-lg font-semibold text-white mb-1">ROC Curve</h3>
                     <p className="text-sm text-zinc-500 mb-6">How well the model distinguishes classes.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <AreaChart data={rocCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <XAxis dataKey={'fpr'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={tooltipStyle} itemStyle={{ color: '#e4e4e7' }} />
                                <Area type="monotone" dataKey={'tpr'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} activeDot={{ r: 6, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
            <GuardedComponent data={prCurve} name="Precision-Recall Curve">
                 <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl h-[350px]">
                     <h3 className="text-lg font-semibold text-white mb-1">Precision-Recall Curve</h3>
                     <p className="text-sm text-zinc-500 mb-6">The trade-off between precision and recall.</p>
                     <div style={{ width: '100%', height: 250 }}>
                        <ResponsiveContainer>
                            <AreaChart data={prCurve} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                                <XAxis dataKey={'recall'} tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                <RechartsTooltip contentStyle={tooltipStyle} itemStyle={{ color: '#e4e4e7' }} />
                                <Area type="monotone" dataKey={'precision'} stroke={accentColor} fill={accentColor} fillOpacity={0.1} strokeWidth={2} activeDot={{ r: 6, strokeWidth: 0 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                     </div>
                </div>
            </GuardedComponent>
        </div>
    </div>
  );

  const renderTrainingHistory = () => (
    <div className="animate-fade-in space-y-6">
      <GuardedComponent data={trainingHistory} name="Training History">
        <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-white mb-1">Training History</h3>
            <p className="text-sm text-zinc-500 mb-6">How model performance changed during training.</p>
            <div style={{ width: '100%', height: 400 }}>
              <ResponsiveContainer>
                <LineChart data={trainingHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <XAxis dataKey="epoch" tick={{ fill: tickColor, fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
                  <YAxis tick={{ fill: tickColor, fontSize: 12 }} domain={[0, 1]} axisLine={false} tickLine={false} dx={-10} />
                  <RechartsTooltip contentStyle={tooltipStyle} formatter={(value: number) => value.toFixed(3)} itemStyle={{ padding: 0 }} />
                  <Legend wrapperStyle={{fontSize: "12px", color: tickColor, paddingTop: "20px" }} iconType="circle" />
                  <Line type="monotone" dataKey="accuracy" stroke="#10b981" dot={false} strokeWidth={2} activeDot={{ r: 6, strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="precision" stroke="#8B5CF6" dot={false} strokeWidth={2} activeDot={{ r: 6, strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="recall" stroke={accentColor} dot={false} strokeWidth={2} activeDot={{ r: 6, strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="f1" stroke="#f59e0b" dot={false} strokeWidth={2} activeDot={{ r: 6, strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
             <GuardedComponent data={hyperparameters} name="Hyperparameters">
                <div className="mt-8 border-t border-white/5 pt-6">
                    <h4 className="font-semibold text-white mb-4">Hyperparameters</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="bg-black/20 p-3 rounded-lg border border-white/5"><span className="text-zinc-500 block text-xs uppercase tracking-wide mb-1">Epochs</span> <span className="font-mono text-white text-lg">{hyperparameters.epochs}</span></div>
                        <div className="bg-black/20 p-3 rounded-lg border border-white/5"><span className="text-zinc-500 block text-xs uppercase tracking-wide mb-1">Learning Rate</span> <span className="font-mono text-white text-lg">{hyperparameters.learningRate}</span></div>
                        <div className="bg-black/20 p-3 rounded-lg border border-white/5"><span className="text-zinc-500 block text-xs uppercase tracking-wide mb-1">Batch Size</span> <span className="font-mono text-white text-lg">{hyperparameters.batchSize}</span></div>
                    </div>
                </div>
            </GuardedComponent>
        </div>
      </GuardedComponent>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <section className="text-center pt-2">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Model Report</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">Comprehensive analysis of your model's performance.</p>
      </section>
      
      <div className="flex justify-center">
          <div className="inline-flex p-1 bg-zinc-900/80 backdrop-blur-sm rounded-xl border border-white/10 shadow-lg shadow-black/20">
            {['summary', 'performance', 'training'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2 text-sm font-medium rounded-lg transition-all capitalize ${
                        activeTab === tab
                            ? 'bg-zinc-800 text-white shadow-sm ring-1 ring-white/10'
                            : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                    }`}
                >
                    {tab}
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
