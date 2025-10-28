
import React from 'react';
import UploadIcon from './icons/UploadIcon';

const FileUploadPrompt: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 p-8 text-center">
      <div className="mb-4 text-green-500">
        <UploadIcon className="h-16 w-16" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Upload your Dataset</h2>
      <p className="text-gray-500 dark:text-gray-400 max-w-sm">
        Click the upload icon in the chat input to upload a CSV file and start building your machine learning model.
      </p>
      <div className="mt-6 text-left text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700/50 p-4 rounded-lg">
        <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Example Use Cases:</h4>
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
