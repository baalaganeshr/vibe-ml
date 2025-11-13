import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
import { type TrainingResults, type FeatureImportance } from '../types';
import DownloadIcon from './icons/DownloadIcon';
import ApiIcon from './icons/ApiIcon';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import InfoIcon from './icons/InfoIcon';
import ConfusionMatrixDetailModal from './ConfusionMatrixDetailModal';
import FeatureDetailModal from './FeatureDetailModal';


interface ResultsPanelProps {
  results: TrainingResults;
}

const mockDataPoints = {
  tp: [
    { id: 'CUST-089', age: 45, income: 95000, usage: 25, predicted: 1, actual: 1 },
    { id: 'CUST-123', age: 32, income: 62000, usage: 18, predicted: 1, actual: 1 },
    { id: 'CUST-211', age: 53, income: 110000, usage: 30, predicted: 1, actual: 1 },
  ],
  tn: [
    { id: 'CUST-024', age: 28, income: 55000, usage: 5, predicted: 0, actual: 0 },
    { id: 'CUST-056', age: 35, income: 75000, usage: 10, predicted: 0, actual: 0 },
    { id: 'CUST-078', age: 41, income: 82000, usage: 7, predicted: 0, actual: 0 },
  ],
  fp: [
     { id: 'CUST-345', age: 51, income: 120000, usage: 8, predicted: 1, actual: 0 },
     { id: 'CUST-412', age: 22, income: 45000, usage: 3, predicted: 1, actual: 0 },
  ],
  fn: [
     { id: 'CUST-567', age: 25, income: 48000, usage: 22, predicted: 0, actual: 1 },
     { id: 'CUST-601', age: 39, income: 68000, usage: 28, predicted: 0, actual: 1 },
  ],
};

const cellTitles = {
    tp: 'True Positives',
    tn: 'True Negatives',
    fp: 'False Positives',
    fn: 'False Negatives'
};

const modalHeaders = ['Customer ID', 'Age', 'Income ($)', 'Usage Freq.', 'Predicted', 'Actual'];

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => {
    return (
        <div className="relative group">
            {children}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 text-xs text-white bg-slate-950 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 border border-slate-700">
                {text}
                <svg className="absolute text-slate-950 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve">
                    <polygon className="fill-current" points="0,0 127.5,127.5 255,0"/>
                </svg>
            </div>
        </div>
    );
}

const ChartIcon: React.FC<{color: string}> = ({color}) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 16V4C4 3.44772 4.44772 3 5 3H19C19.5523 3 20 3.44772 20 4V16" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 21H20" stroke="white" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 12L11 9L15 13L18 10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)

const MetricCard: React.FC<{ title: string; value: string; icon: React.ReactNode; tooltipText: string; }> = ({ title, value, icon, tooltipText }) => (
  <div className="bg-slate-900 p-5 rounded-lg shadow-lg border border-slate-800">
    <div className="flex justify-between items-start">
      <div className="space-y-1">
        <Tooltip text={tooltipText}>
          <div className="flex items-center gap-1.5 cursor-help w-fit">
            <h3 className="text-sm font-medium text-slate-400">{title}</h3>
            <InfoIcon className="w-4 h-4 text-slate-500" />
          </div>
        </Tooltip>
        <p className="text-3xl font-bold text-slate-50">{value}</p>
      </div>
      {icon}
    </div>
  </div>
);


const ResultsPanel: React.FC<ResultsPanelProps> = ({ results }) => {
  const { metrics, featureImportance, prCurve, rocCurve, trainingHistory, hyperparameters, confusionMatrix } = results;
  
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentUrl, setDeploymentUrl] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [selectedMatrixCell, setSelectedMatrixCell] = useState<'tp' | 'tn' | 'fp' | 'fn' | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<FeatureImportance | null>(null);
  const [isLogScale, setIsLogScale] = useState(false);

  const tickColor = '#94a3b8'; // slate-400
  const gridColor = '#1e293b'; // slate-800
  const tooltipBackgroundColor = '#0f172a'; // slate-900
  const tooltipBorderColor = '#334155'; // slate-700

  const handleMatrixCellClick = (cell: 'tp' | 'tn' | 'fp' | 'fn') => {
    setSelectedMatrixCell(cell);
  };

  const handleCloseModal = () => {
    setSelectedMatrixCell(null);
  };
  
  const handleFeatureClick = (data: FeatureImportance) => {
    setSelectedFeature(data);
  };

  const handleCloseFeatureModal = () => {
    setSelectedFeature(null);
  };

  const handleDownloadLogs = () => {
    // Generate detailed epoch logs
    let epochLogs = '';
    trainingHistory.forEach((epoch, index) => {
        // Log the first epoch, the last epoch, and every 10th epoch in between to keep logs concise
        if (index === 0 || (index + 1) === trainingHistory.length || (epoch.epoch % 10 === 0 && epoch.epoch !== 0)) {
             epochLogs += `[EPOCH ${String(epoch.epoch).padStart(String(hyperparameters.epochs).length, ' ')}/${hyperparameters.epochs}] Accuracy: ${epoch.accuracy.toFixed(4)}, Precision: ${epoch.precision.toFixed(4)}, Recall: ${epoch.recall.toFixed(4)}, F1: ${epoch.f1.toFixed(4)}\n`;
        }
    });

    const logContent = `[INFO] ${new Date().toISOString()} - Training process started.
[INFO] Initializing secure environment... Success.
[INFO] Preprocessing data...
[INFO]   - Loaded 10,000 rows and 8 columns.
[INFO]   - Identified 'churned' as the target variable.
[INFO]   - No missing values found.
[INFO] Preprocessing complete.
[INFO] Performing feature engineering...
[INFO]   - Applying one-hot encoding to 2 categorical features.
[INFO]   - Scaling numerical features using StandardScaler.
[WARN] Feature 'last_purchase_days_ago' has high skewness. Consider transformation.
[INFO] Feature engineering complete.
[INFO] Training classification model...
[INFO]   - Model: GradientBoostingClassifier
[INFO]   - Hyperparameters:
[INFO]     - Epochs: ${hyperparameters.epochs}
[INFO]     - Learning Rate: ${hyperparameters.learningRate}
[INFO]     - Batch Size: ${hyperparameters.batchSize}
${epochLogs}
[INFO] Model training complete.
[INFO] Evaluating model performance on test set...
[INFO]   - Accuracy: ${metrics.accuracy.toFixed(4)}
[INFO]   - Precision: ${metrics.precision.toFixed(4)}
[INFO]   - Recall: ${metrics.recall.toFixed(4)}
[INFO]   - F1 Score: ${metrics.f1.toFixed(4)}
[INFO]   - AUC-ROC: ${metrics.auc.toFixed(4)}
[INFO] Evaluation complete.
[INFO] Finalizing results... Success.
[INFO] ${new Date().toISOString()} - Training process finished.`;

    const blob = new Blob([logContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'training_logs.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
    const handleDownloadModel = () => {
    // In a real app, this would be the actual serialized model.
    const mockModelContent = "This is a placeholder for your trained machine learning model. In a real-world scenario, this file would contain the serialized model object (e.g., using Python's pickle library) ready for deployment.";
    const blob = new Blob([mockModelContent], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'model.pkl';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadPredictions = () => {
    // Mock predictions based on the dataset preview or a subset of the training data
    const header = "customerID,predicted_churn_probability,predicted_churn_label\n";
    const rows = [
      "CUST-001,0.82,1",
      "CUST-002,0.15,0",
      "CUST-003,0.05,0",
      "CUST-004,0.67,1",
      "CUST-005,0.23,0",
    ].join('\n');
    const csvContent = header + rows;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'predictions.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportDetails = () => {
    const modelDetails = {
      hyperparameters,
      evaluationMetrics: metrics,
      featureImportance,
      trainingHistory,
    };
    const jsonString = JSON.stringify(modelDetails, null, 2);
    const blob = new Blob([jsonString], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'model_details.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };


  const handleDeploy = () => {
    setIsDeploying(true);
    setDeploymentUrl(null);
    setCopiedUrl(false);
    setCopiedCurl(false);
    setTimeout(() => {
      const modelId = `mod_${Math.random().toString(36).substring(2, 12)}`;
      const mockUrl = `https://api.vibeml.dev/v1/predict/${modelId}`;
      setDeploymentUrl(mockUrl);
      setIsDeploying(false);
    }, 3000); // Simulate 3-second deployment
  };

  const handleCopy = (textToCopy: string, type: 'url' | 'curl') => {
    navigator.clipboard.writeText(textToCopy);
    if (type === 'url') {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } else {
      setCopiedCurl(true);
      setTimeout(() => setCopiedCurl(false), 2000);
    }
  };

  const curlExample = deploymentUrl ? `curl -X POST ${deploymentUrl} \\
-H "Content-Type: application/json" \\
-d '{"features": [0.5, 2.3, ...]}'` : '';

  const accuracyTooltip = "Measures how often the model is correct overall. It's the percentage of correct predictions (true positives + true negatives) out of the total number of cases.";
  const precisionTooltip = "Measures the accuracy of positive predictions. Of all the times the model predicted 'positive', how often was it correct? High precision indicates a low false positive rate.";
  const recallTooltip = "Measures the model's ability to find all actual positive cases. Of all the actual 'positive' cases in the data, how many did the model find? High recall indicates a low false negative rate.";
  const f1Tooltip = "A single score that balances Precision and Recall. It's the harmonic mean of the two, useful when you need a good balance between minimizing false positives (Precision) and false negatives (Recall).";
  const aucRocTooltip = "The Area Under the ROC Curve (AUC-ROC) measures the model's ability to distinguish between positive and negative classes. An AUC of 1.0 represents a perfect model, while an AUC of 0.5 represents a model with no discriminative ability (like a random guess).";


  return (
    <div className="space-y-10 animate-fade-in">
      <section aria-labelledby="results-title">
        <h2 id="results-title" className="text-3xl font-bold text-slate-50 mb-4">Model Results</h2>
        <p className="text-slate-400 max-w-3xl">Here's a detailed breakdown of your model's performance. Dive into the metrics, visualizations, and actions below to understand and utilize your new model.</p>
      </section>

       <section aria-labelledby="scorecard-title">
          <h3 id="scorecard-title" className="text-2xl font-bold text-slate-100 mb-4">Model Scorecard</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <MetricCard title="Accuracy" value={`${(metrics.accuracy * 100).toFixed(1)}%`} icon={<ChartIcon color="#10b981" />} tooltipText={accuracyTooltip} />
                <MetricCard title="Precision" value={`${(metrics.precision * 100).toFixed(1)}%`} icon={<ChartIcon color="#10b981" />} tooltipText={precisionTooltip} />
                <MetricCard title="Recall" value={`${(metrics.recall * 100).toFixed(1)}%`} icon={<ChartIcon color="#f59e0b" />} tooltipText={recallTooltip} />
                <MetricCard title="F1 Score" value={`${(metrics.f1 * 100).toFixed(1)}%`} icon={<ChartIcon color="#ef4444" />} tooltipText={f1Tooltip} />
                <MetricCard title="AUC-ROC" value={`${metrics.auc.toFixed(2)}`} icon={<ChartIcon color="#3b82f6" />} tooltipText={aucRocTooltip} />
            </div>
      </section>

      <section aria-labelledby="performance-title">
        <h3 id="performance-title" className="text-2xl font-bold text-slate-100 mb-4">Performance Analysis</h3>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-800">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                    <Tooltip text="Feature Importance scores indicate how much each feature contributed to the model's predictions. Higher scores mean the feature was more influential in the decision-making process. Click a bar for more details.">
                        <div className="flex items-center gap-1.5 cursor-help w-fit">
                        <h4 className="text-lg font-bold text-slate-200">Feature Importance</h4>
                        <InfoIcon className="w-5 h-5 text-slate-400" />
                        </div>
                    </Tooltip>
                    <label htmlFor="logScaleToggle" className="flex items-center cursor-pointer">
                    <span className="text-sm font-medium text-slate-400 mr-3">Log Scale</span>
                    <div className="relative">
                        <input
                        id="logScaleToggle"
                        type="checkbox"
                        className="sr-only peer"
                        checked={isLogScale}
                        onChange={(e) => setIsLogScale(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-500 dark:peer-focus:ring-offset-slate-900 peer-focus:ring-offset-2 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-600 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                    </div>
                    </label>
                </div>
                <div style={{ width: '100%', height: 350 }}>
                    <ResponsiveContainer>
                        <BarChart data={featureImportance} margin={{ top: 5, right: 10, left: 0, bottom: 80 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                            <XAxis dataKey="feature" interval={0} angle={-45} textAnchor="end" tick={{ fill: tickColor, fontSize: 12 }} />
                            <YAxis
                                type="number"
                                scale={isLogScale ? 'log' : 'linear'}
                                domain={isLogScale ? [0.01, 'auto'] : [0, 'auto']}
                                tickFormatter={(tick) => `${(tick * 100).toFixed(0)}%`}
                                tick={{ fill: tickColor }}
                                allowDataOverflow
                            />
                            <RechartsTooltip 
                                formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Importance']}
                                cursor={{ fill: 'rgba(16, 185, 129, 0.1)' }}
                                contentStyle={{
                                    backgroundColor: tooltipBackgroundColor,
                                    borderColor: tooltipBorderColor,
                                    color: tickColor,
                                }}
                            />
                            <Bar dataKey="importance" name="Importance" onClick={handleFeatureClick}>
                                {featureImportance.map((entry) => (
                                    <Cell 
                                        cursor="pointer"
                                        key={`cell-${entry.feature}`} 
                                        fill={entry.feature === selectedFeature?.feature ? '#047857' : '#10b981'}
                                        className="transition-colors"
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="lg:col-span-2 bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-800">
                <h4 className="text-lg font-bold text-slate-200 mb-6">Confusion Matrix</h4>
                <div className="flex items-center justify-center h-[calc(100%-40px)]">
                    <p className="transform -rotate-90 whitespace-nowrap text-sm font-semibold text-slate-400 tracking-wider">Actual Class</p>
                    <div className="grid grid-cols-[auto_1fr_1fr] grid-rows-[auto_1fr_1fr] gap-x-4 gap-y-2 items-center">
                    {/* Top X-axis labels */}
                    <div></div>
                    <p className="text-center text-sm font-semibold text-slate-400">Predicted Positive</p>
                    <p className="text-center text-sm font-semibold text-slate-400">Predicted Negative</p>
                    
                    {/* First row */}
                    <p className="text-right text-sm font-semibold text-slate-400">Actual<br/>Positive</p>
                    <button onClick={() => handleMatrixCellClick('tp')} className="bg-emerald-900/50 p-4 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-slate-800 border border-emerald-500/30 hover:border-emerald-500/70">
                        <p className="text-xs text-emerald-300 font-medium">True Positive</p>
                        <p className="text-2xl font-bold text-emerald-400">{confusionMatrix.tp}</p>
                    </button>
                    <button onClick={() => handleMatrixCellClick('fn')} className="bg-red-900/50 p-4 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-offset-slate-800 border border-red-500/30 hover:border-red-500/70">
                        <p className="text-xs text-red-300 font-medium">False Negative</p>
                        <p className="text-2xl font-bold text-red-400">{confusionMatrix.fn}</p>
                    </button>

                    {/* Second row */}
                    <p className="text-right text-sm font-semibold text-slate-400">Actual<br/>Negative</p>
                    <button onClick={() => handleMatrixCellClick('fp')} className="bg-red-900/50 p-4 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-offset-slate-800 border border-red-500/30 hover:border-red-500/70">
                        <p className="text-xs text-red-300 font-medium">False Positive</p>
                        <p className="text-2xl font-bold text-red-400">{confusionMatrix.fp}</p>
                    </button>
                    <button onClick={() => handleMatrixCellClick('tn')} className="bg-emerald-900/50 p-4 rounded-lg text-center transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-slate-800 border border-emerald-500/30 hover:border-emerald-500/70">
                        <p className="text-xs text-emerald-300 font-medium">True Negative</p>
                        <p className="text-2xl font-bold text-emerald-400">{confusionMatrix.tn}</p>
                    </button>
                    </div>
                </div>
                <p className="text-center mt-3 text-sm font-semibold text-slate-400 tracking-wider">Predicted Class</p>
            </div>
        </div>
      </section>

      <section aria-labelledby="curves-title">
        <h3 id="curves-title" className="text-2xl font-bold text-slate-100 mb-4">Model Prediction Curves</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-800">
                <h4 className="text-lg font-bold text-slate-200 mb-4">Precision-Recall Curve</h4>
                <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <LineChart
                    data={prCurve}
                    margin={{ top: 5, right: 20, left: 0, bottom: 25 }}
                    >
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis
                        dataKey="recall"
                        type="number"
                        domain={[0, 1]}
                        tickFormatter={(tick) => `${(tick * 100).toFixed(0)}%`}
                        tick={{ fill: tickColor }}
                        label={{ value: 'Recall', position: 'insideBottom', offset: -15, fill: tickColor, fontSize: 14 }}
                    />
                    <YAxis
                        domain={[0, 1]}
                        tickFormatter={(tick) => `${(tick * 100).toFixed(0)}%`}
                        tick={{ fill: tickColor }}
                        label={{ value: 'Precision', angle: -90, position: 'insideLeft', fill: tickColor, fontSize: 14, dx: -10 }}
                    />
                    <RechartsTooltip
                        formatter={(value: number, name: string) => [`${(value * 100).toFixed(1)}%`, name.charAt(0).toUpperCase() + name.slice(1)]}
                        labelFormatter={(label) => `Recall: ${(label * 100).toFixed(1)}%`}
                        cursor={{ stroke: '#4b5563', strokeDasharray: '3 3' }}
                        contentStyle={{
                            backgroundColor: tooltipBackgroundColor,
                            borderColor: tooltipBorderColor,
                            color: tickColor,
                        }}
                    />
                    <Line type="monotone" dataKey="precision" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} activeDot={{ r: 6 }} name="Precision-Recall" />
                    </LineChart>
                </ResponsiveContainer>
                </div>
            </div>
            <div className="bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-800">
                <h4 className="text-lg font-bold text-slate-200 mb-4">AUC-ROC Curve</h4>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                    <AreaChart
                        data={rocCurve}
                        margin={{ top: 5, right: 20, left: 0, bottom: 25 }}
                    >
                        <defs>
                        <linearGradient id="colorAuc" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                        <XAxis
                        dataKey="fpr"
                        type="number"
                        domain={[0, 1]}
                        tickFormatter={(tick) => `${(tick * 100).toFixed(0)}%`}
                        tick={{ fill: tickColor }}
                        label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -15, fill: tickColor, fontSize: 14 }}
                        />
                        <YAxis
                        domain={[0, 1]}
                        tickFormatter={(tick) => `${(tick * 100).toFixed(0)}%`}
                        tick={{ fill: tickColor }}
                        label={{ value: 'True Positive Rate', angle: -90, position: 'insideLeft', fill: tickColor, fontSize: 14, dx: -10 }}
                        />
                        <RechartsTooltip
                        formatter={(value: number, name: string) => [`${(value * 100).toFixed(1)}%`, name === 'tpr' ? 'TPR' : 'FPR']}
                        labelFormatter={(label) => `FPR: ${(label * 100).toFixed(1)}%`}
                        cursor={{ stroke: '#4b5563', strokeDasharray: '3 3' }}
                        contentStyle={{
                            backgroundColor: tooltipBackgroundColor,
                            borderColor: tooltipBorderColor,
                            color: tickColor,
                        }}
                        />
                        <Area type="monotone" dataKey="tpr" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorAuc)" name="ROC Curve" />
                        <Line type="monotone" dataKey={(payload) => payload.fpr} stroke="#94a3b8" strokeDasharray="5 5" dot={false} name="Random Guess" />
                    </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
      </section>
      
      <section aria-labelledby="actions-title">
        <h3 id="actions-title" className="text-2xl font-bold text-slate-100 mb-4">Actions Hub</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-800">
                <h4 className="text-lg font-bold text-slate-200 mb-4">Downloads & Exports</h4>
                <div className="flex flex-col space-y-3">
                    <button 
                        onClick={handleDownloadPredictions}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-700 text-slate-50 font-semibold rounded-lg hover:bg-slate-600 transition-all duration-300 transform hover:scale-[1.03] shadow-md hover:shadow-lg"
                    >
                        <DownloadIcon />
                        Download Predictions (.csv)
                    </button>
                    <button
                        onClick={handleDownloadLogs}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-700 text-slate-50 font-semibold rounded-lg hover:bg-slate-600 transition-all duration-300 transform hover:scale-[1.03] shadow-md hover:shadow-lg"
                    >
                        <DownloadIcon />
                        Download Logs (.txt)
                    </button>
                    <button
                        onClick={handleExportDetails}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-700 text-slate-50 font-semibold rounded-lg hover:bg-slate-600 transition-all duration-300 transform hover:scale-[1.03] shadow-md hover:shadow-lg"
                    >
                        <DownloadIcon />
                        Export Model Details (.json)
                    </button>
                    <button
                        onClick={handleDownloadModel}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-700 text-slate-50 font-semibold rounded-lg hover:bg-slate-600 transition-all duration-300 transform hover:scale-[1.03] shadow-md hover:shadow-lg"
                    >
                        <DownloadIcon />
                        Download Model File (.pkl)
                    </button>
                </div>
            </div>
             <div className="bg-slate-900 p-6 rounded-lg shadow-lg border border-slate-800">
                <h4 className="text-lg font-bold text-slate-200 mb-4">Deploy Model</h4>
                <p className="text-slate-400 mb-6 text-sm">
                    Instantly deploy your trained model as a REST API endpoint.
                </p>
                
                { !deploymentUrl && !isDeploying && (
                    <button 
                        onClick={handleDeploy}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-slate-900"
                    >
                        <ApiIcon />
                        Deploy to API Endpoint
                    </button>
                )}

                { isDeploying && (
                    <div className="flex items-center justify-center gap-4 p-4 bg-slate-800 rounded-lg h-28">
                        <svg className="animate-spin h-6 w-6 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <div>
                            <p className="font-semibold text-slate-200">Deployment in progress...</p>
                            <p className="text-sm text-slate-400">This may take a few moments.</p>
                        </div>
                    </div>
                )}

                { deploymentUrl && !isDeploying && (
                    <div className="animate-fade-in space-y-4">
                        <p className="text-emerald-400 font-semibold flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Deployment Successful!
                        </p>
                        <div>
                            <label htmlFor="apiUrl" className="text-sm font-medium text-slate-300">Your API Endpoint:</label>
                            <div className="flex items-center gap-2 mt-1 p-3 bg-slate-800 rounded-md font-mono text-sm text-slate-300 relative border border-slate-700">
                                <input id="apiUrl" type="text" readOnly value={deploymentUrl} className="bg-transparent outline-none w-full"/>
                                <button 
                                    onClick={() => handleCopy(deploymentUrl, 'url')}
                                    className="flex-shrink-0 p-1.5 rounded-md hover:bg-slate-700 text-slate-400"
                                    aria-label="Copy URL"
                                >
                                    {copiedUrl ? <CheckIcon className="text-emerald-400" /> : <CopyIcon />}
                                </button>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-300 mb-2">Example cURL request:</p>
                            <div className="p-4 bg-slate-800 rounded-md font-mono text-xs text-slate-300 overflow-x-auto relative group border border-slate-700">
                                <code className="whitespace-pre">
                                    {curlExample}
                                </code>
                                <button 
                                    onClick={() => handleCopy(curlExample, 'curl')}
                                    className="absolute top-2 right-2 p-1.5 rounded-md text-slate-400 bg-slate-700 opacity-0 group-hover:opacity-100 transition-opacity"
                                    aria-label="Copy cURL command"
                                >
                                    {copiedCurl ? <CheckIcon className="text-emerald-400" /> : <CopyIcon />}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
      </section>

       <ConfusionMatrixDetailModal
        isOpen={selectedMatrixCell !== null}
        onClose={handleCloseModal}
        title={selectedMatrixCell ? cellTitles[selectedMatrixCell] : ''}
        data={selectedMatrixCell ? mockDataPoints[selectedMatrixCell] : []}
        headers={modalHeaders}
      />
      <FeatureDetailModal
        isOpen={selectedFeature !== null}
        onClose={handleCloseFeatureModal}
        feature={selectedFeature}
      />
    </div>
  );
};

export default ResultsPanel;