
export enum Sender {
  User = 'user',
  AI = 'ai',
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: string;
}

export interface Dataset {
  filename: string;
  rows: number;
  columns: string[];
  preview: (string | number)[][];
}

export interface Metrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export interface TrainingResults {
  metrics: Metrics;
  featureImportance: FeatureImportance[];
  // In a real app, this would contain more data like confusion matrix, etc.
}

export enum PanelState {
  Upload = 'upload',
  Preview = 'preview',
  Training = 'training',
  Results = 'results',
}
