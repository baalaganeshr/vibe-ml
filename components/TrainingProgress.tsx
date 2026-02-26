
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
    <div className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-zinc-800"></div>
        <div className="absolute inset-0 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
             <MLBuddyIcon className="w-8 h-8 text-indigo-400 animate-pulse" />
        </div>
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
        <div className="flex flex-col items-center justify-center h-full w-full p-8 pt-24 text-center animate-fade-in">
             <div className="w-16 h-16 mb-6 flex items-center justify-center mx-auto bg-rose-500/10 rounded-full ring-1 ring-rose-500/20 text-rose-500 shadow-xl">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
             </div>
            <h2 className="text-xl font-bold text-zinc-100 mb-2">Training Failed</h2>
            <p className="text-zinc-400 mb-8 max-w-sm leading-relaxed">{error}</p>
        </div>
      );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-8 pt-24 animate-fade-in relative z-10">
        <MLBuddySpinner />
        <h2 className="text-2xl font-bold text-zinc-100 mb-2 tracking-tight">Building Model</h2>
        <p className="text-zinc-400 mb-8 font-medium animate-pulse">{stages[stageIndex]?.name || "Finalizing..."}</p>
        
        <div className="w-full max-w-sm h-1.5 bg-zinc-800 rounded-full overflow-hidden shadow-inner border border-white/5">
            <div className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 bg-[length:200%_100%] animate-shimmer rounded-full transition-all duration-300 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
    </div>
  );
};

export default TrainingProgress;
