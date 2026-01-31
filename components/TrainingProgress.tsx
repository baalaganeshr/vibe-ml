
import React, { useState, useEffect, useRef } from 'react';
import { type TrainingResults, type Dataset } from '../types';
import { generateTrainingResults } from '../services/geminiService';
import MLBuddyIcon from './icons/MLBuddyIcon';

const stages = [
    { name: "Loading data", duration: 0.05 },
    { name: "Preparing dataset", duration: 0.15 },
    { name: "Analyzing features", duration: 0.30 },
    { name: "Training classification model", duration: 0.40 },
    { name: "Evaluating performance", duration: 0.10 },
];

interface TrainingProgressProps {
  onComplete: (results: TrainingResults) => void;
  dataset: Dataset | null;
  targetVariable: string | null;
}

const MLBuddySpinner: React.FC = () => (
    <div className="relative w-16 h-16" aria-hidden="true">
        <div className="absolute inset-0 border-2 border-slate-700 rounded-full"></div>
        <div className="absolute inset-0 border-2 border-t-blue-500 border-l-blue-500 border-b-blue-500/20 border-r-blue-500/20 rounded-full animate-spin"></div>
        <MLBuddyIcon className="absolute inset-0 m-auto w-6 h-6 text-slate-400" />
    </div>
);


const TrainingProgress: React.FC<TrainingProgressProps> = ({ onComplete, dataset, targetVariable }) => {
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  
  const resultsPromiseRef = useRef<Promise<TrainingResults> | null>(null);

  useEffect(() => {
    if (dataset && targetVariable && !resultsPromiseRef.current) {
        resultsPromiseRef.current = generateTrainingResults(dataset, targetVariable);
        resultsPromiseRef.current.catch(err => {
            console.error(err);
            setError(err.message || "An unknown error occurred while building the model.");
        });
    }

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (error) {
            clearInterval(progressInterval);
            return prev;
        }
        return Math.min(prev + 1, 100)
      });
    }, 50);

    return () => clearInterval(progressInterval);
  }, [dataset, targetVariable, error]);

  useEffect(() => {
    if (error) return;

    let cumulativeDuration = 0;
    for (let i = 0; i < stages.length; i++) {
        cumulativeDuration += stages[i].duration;
        if (progress / 100 < cumulativeDuration) {
            setStageIndex(i);
            break;
        }
    }
    
    if (progress >= 100) {
      setStageIndex(stages.length);
      if (resultsPromiseRef.current) {
          resultsPromiseRef.current
            .then(fullResults => {
                setTimeout(() => onCompleteRef.current(fullResults), 500);
            })
            .catch(() => {
                // Error state is already set by the other effect
            });
      } else if (!dataset || !targetVariable) {
          setError("Missing dataset or target variable information.");
      }
    }
  }, [progress, onComplete, dataset, targetVariable, error]);
  
  if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full p-8 text-center animate-fade-in">
             <div className="w-16 h-16 mb-6 flex items-center justify-center mx-auto text-red-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
             </div>
            <h2 className="text-xl font-semibold text-white mb-2">Training Failed</h2>
            <p className="text-slate-400 mb-8 max-w-sm">{error}</p>
        </div>
      );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-8 animate-fade-in" role="status" aria-label="Model training progress">
        <div className="mb-6">
            <MLBuddySpinner />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">Building your model...</h2>
        <p className="text-slate-400 mb-8" aria-live="polite">{stages[stageIndex]?.name || "Finalizing..."}</p>
        
        <div
            className="w-full max-w-md"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Training progress"
        >
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full" style={{width: `${progress}%`, transition: 'width 0.15s ease-in-out'}}></div>
            </div>
        </div>
    </div>
  );
};

export default TrainingProgress;
