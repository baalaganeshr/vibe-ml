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
      <div className="overflow-auto flex-grow rounded-xl border border-white/5 bg-zinc-900/30">
        <table className="min-w-full">
          <thead className="sticky top-0 z-10 bg-zinc-900/90 backdrop-blur-md">
            <tr>
              {dataset.columns.map((col, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {dataset.preview.map((row, i) => (
              <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                {row.map((cell, j) => (
                  <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">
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