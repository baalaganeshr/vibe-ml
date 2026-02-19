import React from 'react';
import { PanelState, type Dataset, type TrainingResults } from '../types';
import FileUploadPrompt from './FileUploadPrompt';
import DatasetPreview from './DatasetPreview';
import TrainingProgress from './TrainingProgress';
import ResultsPanel from './ResultsPanel';

interface PreviewPanelProps {
  state: PanelState;
  dataset: Dataset | null;
  results: TrainingResults | null;
  onTrainingComplete: (results: TrainingResults) => void;
  targetVariable: string | null;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({
  state,
  dataset,
  results,
  onTrainingComplete,
  targetVariable,
}) => {
  const renderContent = () => {
    switch (state) {
      case PanelState.Preview:
        return dataset ? <DatasetPreview dataset={dataset} /> : <FileUploadPrompt />;
      case PanelState.Training:
        return <TrainingProgress onComplete={onTrainingComplete} dataset={dataset} targetVariable={targetVariable} />;
      case PanelState.Results:
        return results ? <ResultsPanel results={results} /> : <div className="flex items-center justify-center h-full text-zinc-500">No results available.</div>;
      case PanelState.Upload:
      default:
        return <FileUploadPrompt />;
    }
  };

  return (
    <div className="h-full w-full bg-transparent p-4 sm:p-8 overflow-y-auto scroll-smooth pt-24">
      <div className="max-w-7xl mx-auto h-full min-h-[calc(100vh-8rem)]">
        {renderContent()}
      </div>
    </div>
  );
};

export default PreviewPanel;