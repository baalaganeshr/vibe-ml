// Fixed: Corrected the React import statement by removing the extraneous 'a,'.
import React, { useState, useEffect } from 'react';
import { type TrainingResults, type EpochMetric, type Metrics } from '../types';
import InfoIcon from './icons/InfoIcon';

const finalMetrics: Metrics = { accuracy: 0.87, precision: 0.85, recall: 0.88, f1: 0.86 };

const mockResults: Omit<TrainingResults, 'trainingHistory' | 'metrics' | 'hyperparameters'> = {
    featureImportance: [
        { feature: 'usage_frequency', importance: 0.35 },
        { feature: 'income', importance: 0.25 },
        { feature: 'age', importance: 0.18 },
        { feature: 'last_purchase_days_ago', importance: 0.12 },
        { feature: 'support_tickets', importance: 0.10 },
    ],
    prCurve: [
        { recall: 0.0, precision: 1.0 },
        { recall: 0.11, precision: 0.99 },
        { recall: 0.22, precision: 0.97 },
        { recall: 0.35, precision: 0.94 },
        { recall: 0.48, precision: 0.91 },
        { recall: 0.59, precision: 0.89 },
        { recall: 0.73, precision: 0.88 },
        { recall: 0.88, precision: 0.85 },
        { recall: 1.0, precision: 0.82 },
    ],
    confusionMatrix: {
        tp: 440, // True Positives
        tn: 422, // True Negatives
        fp: 78,  // False Positives
        fn: 60,  // False Negatives
    },
};

const stages = [
    "Initializing secure environment...",
    "Preprocessing data...",
    "Performing feature engineering...",
    "Training classification model...",
    "Evaluating model performance...",
    "Finalizing results...",
];

const lrValues = [0.0001, 0.001, 0.01, 0.1];
const batchSizeValues = [16, 32, 64, 128, 256];

const generateTrainingHistory = (metrics: Metrics, epochs: number): EpochMetric[] => {
    const history: EpochMetric[] = [];
    const startMetrics = { accuracy: 0.45, precision: 0.38, recall: 0.32, f1: 0.35 };

    for (let i = 1; i <= epochs; i++) {
        const progress = i / epochs;
        // Using an easing function for a more realistic curve
        const easeOutQuad = (t: number) => t * (2 - t);
        const easedProgress = easeOutQuad(progress);

        const clamp = (value: number) => Math.min(0.99, Math.max(0.1, value));

        history.push({
            epoch: i,
            accuracy: clamp(startMetrics.accuracy + (metrics.accuracy - startMetrics.accuracy) * easedProgress + (Math.random() - 0.5) * 0.04),
            precision: clamp(startMetrics.precision + (metrics.precision - startMetrics.precision) * easedProgress + (Math.random() - 0.5) * 0.05),
            recall: clamp(startMetrics.recall + (metrics.recall - startMetrics.recall) * easedProgress + (Math.random() - 0.5) * 0.04),
            f1: clamp(startMetrics.f1 + (metrics.f1 - startMetrics.f1) * easedProgress + (Math.random() - 0.5) * 0.05),
        });
    }
    // Ensure the final epoch matches the final metrics exactly
    history[history.length - 1] = { epoch: epochs, ...metrics };
    return history;
};


interface TrainingProgressProps {
  onComplete: (results: TrainingResults) => void;
}

const Tooltip: React.FC<{ text: string }> = ({ text, children }) => {
    return (
        <div className="relative group">
            {children}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 text-xs text-white bg-slate-950 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                {text}
                <svg className="absolute text-slate-950 h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve">
                    <polygon className="fill-current" points="0,0 127.5,127.5 255,0"/>
                </svg>
            </div>
        </div>
    );
}


const TrainingProgress: React.FC<TrainingProgressProps> = ({ onComplete }) => {
  const [isConfiguring, setIsConfiguring] = useState(true);
  
  // Config state
  const [epochs, setEpochs] = useState(50);
  const [lrIndex, setLrIndex] = useState(2); // 0.01
  const [batchSizeIndex, setBatchSizeIndex] = useState(1); // 32

  // Progress state
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (isConfiguring) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + 1;
        const currentStageIndex = Math.min(
          Math.floor(newProgress / (100 / stages.length)),
          stages.length - 1
        );
        setStageIndex(currentStageIndex);

        if (newProgress >= 100) {
          clearInterval(interval);
          const fullResults: TrainingResults = {
            ...mockResults,
            metrics: finalMetrics,
            trainingHistory: generateTrainingHistory(finalMetrics, epochs),
            hyperparameters: {
              epochs: epochs,
              learningRate: lrValues[lrIndex],
              batchSize: batchSizeValues[batchSizeIndex],
            },
          };
          setTimeout(() => onComplete(fullResults), 500);
          return 100;
        }
        return newProgress;
      });
    }, 50); // Speed of progress bar

    return () => clearInterval(interval);
  }, [isConfiguring, onComplete, epochs, lrIndex, batchSizeIndex]);

  if (isConfiguring) {
    return (
      <div className="flex flex-col h-full w-full bg-white dark:bg-slate-900 rounded-lg shadow-md p-8 animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">Configure Training</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">Adjust the hyperparameters before starting the training process.</p>
        
        <div className="space-y-6 flex-grow">
          {/* Epochs */}
          <div>
            <Tooltip text="An epoch is one complete pass through the entire training dataset. More epochs can lead to better model performance, but too many can cause overfitting.">
                <label htmlFor="epochs" className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 cursor-help">
                <span className="flex items-center gap-1.5">Epochs <InfoIcon className="w-4 h-4 text-slate-400" /></span>
                <span className="font-bold text-emerald-500">{epochs}</span>
                </label>
            </Tooltip>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">How many times the model sees the entire dataset.</p>
            <input
              id="epochs"
              type="range"
              min="10"
              max="200"
              step="10"
              value={epochs}
              onChange={(e) => setEpochs(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-emerald-500"
            />
          </div>

          {/* Learning Rate */}
          <div>
            <Tooltip text="The learning rate controls how much the model's parameters are adjusted with respect to the loss gradient. A smaller value may lead to more accurate training, but it will take longer.">
                <label htmlFor="learningRate" className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 cursor-help">
                <span className="flex items-center gap-1.5">Learning Rate <InfoIcon className="w-4 h-4 text-slate-400" /></span>
                <span className="font-bold text-emerald-500">{lrValues[lrIndex]}</span>
                </label>
            </Tooltip>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Controls how much to change the model in response to error.</p>
            <input
              id="learningRate"
              type="range"
              min="0"
              max={lrValues.length - 1}
              step="1"
              value={lrIndex}
              onChange={(e) => setLrIndex(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-emerald-500"
            />
          </div>

          {/* Batch Size */}
          <div>
            <Tooltip text="The batch size is the number of training examples utilized in one iteration. A larger batch size can lead to faster training, but may require more memory.">
                <label htmlFor="batchSize" className="flex justify-between text-sm font-medium text-slate-700 dark:text-slate-300 mb-1 cursor-help">
                    <span className="flex items-center gap-1.5">Batch Size <InfoIcon className="w-4 h-4 text-slate-400" /></span>
                    <span className="font-bold text-emerald-500">{batchSizeValues[batchSizeIndex]}</span>
                </label>
            </Tooltip>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">The number of samples processed before the model is updated.</p>
            <input
              id="batchSize"
              type="range"
              min="0"
              max={batchSizeValues.length - 1}
              step="1"
              value={batchSizeIndex}
              onChange={(e) => setBatchSizeIndex(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700 accent-emerald-500"
            />
          </div>
        </div>

        <button 
          onClick={() => setIsConfiguring(false)}
          className="mt-8 w-full px-4 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-slate-800"
        >
          Start Training
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-white dark:bg-slate-900 rounded-lg shadow-md p-8 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Training Model</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8">{stages[stageIndex]}</p>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4">
        <div
          className="bg-emerald-500 h-4 rounded-full transition-all duration-500 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-emerald-500 font-bold text-xl mt-4">{progress}%</p>
    </div>
  );
};

export default TrainingProgress;