import React from 'react';
import UploadIcon from './icons/UploadIcon';

const FileUploadPrompt: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 p-8 text-center">
      <div className="mb-4 text-emerald-500">
        <UploadIcon className="h-16 w-16" />
      </div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">Upload your Dataset</h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-sm">
        Click the upload icon in the chat input to upload a CSV file and start building your machine learning model.
      </p>
      <div className="mt-6 text-left text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg">
        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-2">Example Use Cases:</h4>
        <ul className="list-disc list-inside space-y-1">
            <li><strong>Churn Prediction:</strong> Predict which customers are likely to cancel a service.</li>
            <li><strong>Sales Forecasting:</strong> Forecast future sales based on historical data.</li>
            <li><strong>Lead Scoring:</strong> Identify which leads are most likely to convert.</li>
        </ul>
      </div>
    </div>
  );
};

export default FileUploadPrompt;