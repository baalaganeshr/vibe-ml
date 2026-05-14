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
  onFileUploadClick?: () => void;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({
  state,
  dataset,
  results,
  onTrainingComplete,
  targetVariable,
  onFileUploadClick,
}) => {
  const renderContent = () => {
    switch (state) {
      case PanelState.Preview:
        return dataset ? <DatasetPreview dataset={dataset} /> : <FileUploadPrompt onFileUploadClick={onFileUploadClick} />;
      case PanelState.Training:
        return <TrainingProgress onComplete={onTrainingComplete} dataset={dataset} targetVariable={targetVariable} />;
      case PanelState.Results:
        return results ? <ResultsPanel results={results} /> : <p>No results yet.</p>;
      case PanelState.Upload:
      default:
        return <FileUploadPrompt onFileUploadClick={onFileUploadClick} />;
    }
  };

  return (
    <div className="h-full w-full bg-transparent p-4 sm:p-6 overflow-y-auto">
      {renderContent()}
    </div>
  );
};

export default PreviewPanel;