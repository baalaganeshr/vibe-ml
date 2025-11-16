
export enum Sender {
  User = 'user',
  AI = 'ai',
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  isError?: boolean;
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
  auc: number;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export interface PRCPoint {
  recall: number;
  precision: number;
}

export interface ROCPoint {
  fpr: number; // False Positive Rate
  tpr: number; // True Positive Rate
}

export interface EpochMetric {
  epoch: number;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
}

export interface ConfusionMatrix {
  tp: number; // True Positives
  tn: number; // True Negatives
  fp: number; // False Positives
  fn: number; // False Negatives
}

export interface TrainingResults {
  metrics: Metrics;
  featureImportance: FeatureImportance[];
  prCurve: PRCPoint[];
  rocCurve: ROCPoint[];
  trainingHistory: EpochMetric[];
  confusionMatrix: ConfusionMatrix;
  hyperparameters: {
    epochs: number;
    learningRate: number;
    batchSize: number;
  };
  // In a real app, this would contain more data like confusion matrix, etc.
}

export enum PanelState {
  Upload = 'upload',
  Preview = 'preview',
  Training = 'training',
  Results = 'results',
}

export interface GeminiStreamChunk {
  text?: string;
  functionCall?: {
    name: string;
    args: any;
  };
}
