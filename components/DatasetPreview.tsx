
import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Dataset Preview</h2>
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4 bg-gray-100 dark:bg-gray-700/50 p-3 rounded-md">
        <p><strong className="font-semibold text-gray-700 dark:text-gray-300">Filename:</strong> {dataset.filename}</p>
        <p><strong className="font-semibold text-gray-700 dark:text-gray-300">Rows:</strong> {dataset.rows.toLocaleString()}</p>
        <p><strong className="font-semibold text-gray-700 dark:text-gray-300">Columns:</strong> {dataset.columns.length}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-600">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              {dataset.columns.map((col, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
            {dataset.preview.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                {row.map((cell, j) => (
                  <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DatasetPreview;
