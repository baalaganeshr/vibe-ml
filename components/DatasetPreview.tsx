import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 tracking-tight">Data Preview</h2>
          <p className="text-neutral-400 text-sm">A sample of your uploaded data.</p>
        </div>
      </div>
      
      <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-neutral-400 mb-6 bg-neutral-900/50 p-4 rounded-xl border border-neutral-800">
        <div className="flex items-center gap-2">
            <span className="p-1.5 bg-neutral-800 rounded-lg"><svg className="w-4 h-4 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg></span>
            <span className="font-mono text-neutral-200">{dataset.filename}</span>
        </div>
        <div className="h-4 w-px bg-neutral-700 mx-2 hidden sm:block"></div>
        <div className="flex items-center gap-2"><strong className="font-medium text-neutral-300">Rows:</strong> {dataset.rows.toLocaleString()}</div>
        <div className="flex items-center gap-2"><strong className="font-medium text-neutral-300">Columns:</strong> {dataset.columns.length}</div>
      </div>

      <div className="overflow-auto flex-grow rounded-xl border border-neutral-800 shadow-inner bg-neutral-900/20">
        <table className="min-w-full border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-neutral-900/95 backdrop-blur-md shadow-sm">
            <tr>
              {dataset.columns.map((col, i) => (
                <th
                  key={i}
                  scope="col"
                  className="px-6 py-3.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider border-b border-neutral-800"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/50">
            {dataset.preview.map((row, i) => (
              <tr key={i} className="hover:bg-neutral-800/30 transition-colors even:bg-white/[0.02]">
                {row.map((cell, j) => (
                  <td key={j} className="px-6 py-3.5 whitespace-nowrap text-sm text-zinc-300">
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