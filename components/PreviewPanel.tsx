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
  const handleFileUploadClick = () => {
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
        fileInput.click();
    }
  };

  const renderContent = () => {
    switch (state) {
      case PanelState.Preview:
        return dataset ? <DatasetPreview dataset={dataset} /> : <FileUploadPrompt onFileUploadClick={handleFileUploadClick} />;
      case PanelState.Training:
        return <TrainingProgress onComplete={onTrainingComplete} dataset={dataset} targetVariable={targetVariable} />;
      case PanelState.Results:
        return results ? <ResultsPanel results={results} /> : <p>No results yet.</p>;
      case PanelState.Upload:
      default:
        return <FileUploadPrompt onFileUploadClick={handleFileUploadClick} />;
    }
  };

  return (
    <div className="h-full w-full bg-transparent p-4 sm:p-6 overflow-y-auto">
      {renderContent()}
    </div>
  );
};

export default PreviewPanel;