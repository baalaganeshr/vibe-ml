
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
  theme: 'light' | 'dark';
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({
  state,
  dataset,
  results,
  onTrainingComplete,
  theme,
}) => {
  const renderContent = () => {
    switch (state) {
      case PanelState.Preview:
        return dataset ? <DatasetPreview dataset={dataset} /> : <FileUploadPrompt />;
      case PanelState.Training:
        return <TrainingProgress onComplete={onTrainingComplete} />;
      case PanelState.Results:
        return results ? <ResultsPanel results={results} theme={theme} /> : <p>No results yet.</p>;
      case PanelState.Upload:
      default:
        return <FileUploadPrompt />;
    }
  };

  return (
    <div className="h-full w-full bg-gray-50 dark:bg-gray-900 p-6 overflow-y-auto">
      {renderContent()}
    </div>
  );
};

export default PreviewPanel;
