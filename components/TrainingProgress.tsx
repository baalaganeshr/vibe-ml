
import React, { useState, useEffect } from 'react';
import { type TrainingResults } from '../types';

const mockResults: TrainingResults = {
    metrics: { accuracy: 0.87, precision: 0.85, recall: 0.88, f1: 0.86 },
    featureImportance: [
        { feature: 'usage_frequency', importance: 0.35 },
        { feature: 'income', importance: 0.25 },
        { feature: 'age', importance: 0.18 },
        { feature: 'last_purchase_days_ago', importance: 0.12 },
        { feature: 'support_tickets', importance: 0.10 },
    ],
};

const stages = [
    "Initializing secure environment...",
    "Preprocessing data...",
    "Performing feature engineering...",
    "Training classification model...",
    "Evaluating model performance...",
    "Finalizing results...",
];

interface TrainingProgressProps {
  onComplete: (results: TrainingResults) => void;
}

const TrainingProgress: React.FC<TrainingProgressProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + 1;
        if (newProgress >= (stageIndex + 1) * (100 / stages.length)) {
            if(stageIndex < stages.length - 1) {
                setStageIndex(i => i + 1);
            }
        }
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(mockResults), 500);
          return 100;
        }
        return newProgress;
      });
    }, 50); // Speed of progress bar

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stageIndex]);

  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Training Model</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{stages[stageIndex]}</p>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
        <div
          className="bg-green-500 h-4 rounded-full transition-all duration-500 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-green-500 font-bold text-xl mt-4">{progress}%</p>
    </div>
  );
};

export default TrainingProgress;
