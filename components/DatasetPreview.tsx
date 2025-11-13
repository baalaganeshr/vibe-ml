import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Dataset Preview</h2>
      <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400 mb-4 bg-slate-100 dark:bg-slate-800/50 p-3 rounded-md">
        <p><strong className="font-semibold text-slate-700 dark:text-slate-300">Filename:</strong> {dataset.filename}</p>
        <p><strong className="font-semibold text-slate-700 dark:text-slate-300">Rows:</strong> {dataset.rows.toLocaleString()}</p>
        <p><strong className="font-semibold text-slate-700 dark:text-slate-300">Columns:</strong> {dataset.columns.length}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
          <thead className="bg-slate-50 dark:bg-slate-800">
            <tr>
              {dataset.columns.map((col, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
            {dataset.preview.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800">
                {row.map((cell, j) => (
                  <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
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