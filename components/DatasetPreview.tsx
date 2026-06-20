import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Data Preview</h2>
      <p className="text-slate-400 mb-6">A sample of your uploaded data.</p>
      
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6 text-sm text-slate-400 mb-6">
        <div><strong className="font-semibold text-slate-200">File:</strong> <span className="font-mono bg-slate-800/50 px-1.5 py-0.5 rounded">{dataset.filename}</span></div>
        <div><strong className="font-semibold text-slate-200">Rows:</strong> {dataset.rows.toLocaleString()}</div>
        <div><strong className="font-semibold text-slate-200">Columns:</strong> {dataset.columns.length}</div>
      </div>
      <div className="overflow-auto flex-grow rounded-lg border border-white/10 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        <table className="min-w-full">
          <thead className="sticky top-0 z-10 bg-[#0A0A0A]/80 backdrop-blur-sm">
            <tr>
              {dataset.columns.map((col, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {dataset.preview.map((row, i) => (
              <tr key={i} className="hover:bg-slate-800/40 transition-colors">
                {row.map((cell, j) => (
                  <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                    {String(cell)}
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