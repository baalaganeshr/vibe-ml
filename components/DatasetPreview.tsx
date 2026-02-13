import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col p-1">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 tracking-tight">Data Preview</h2>
        <p className="text-slate-400">A sample of your uploaded data.</p>
      </div>
      
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6 text-sm text-slate-400 mb-6 bg-zinc-900/40 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
            <span className="font-medium text-slate-500">File</span>
            <span className="font-mono text-slate-200 bg-zinc-800/50 px-2 py-0.5 rounded border border-white/5">{dataset.filename}</span>
        </div>
        <div className="flex items-center gap-2">
            <span className="font-medium text-slate-500">Rows</span>
            <span className="text-slate-200 font-semibold">{dataset.rows.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2">
            <span className="font-medium text-slate-500">Columns</span>
            <span className="text-slate-200 font-semibold">{dataset.columns.length}</span>
        </div>
      </div>

      <div className="overflow-hidden flex-grow rounded-xl border border-white/5 bg-zinc-900/20 shadow-inner">
        <div className="overflow-auto h-full scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
            <table className="min-w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-zinc-950/90 backdrop-blur-md shadow-sm">
                <tr>
                {dataset.columns.map((col, i) => (
                    <th
                    key={i}
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-white/5 whitespace-nowrap"
                    >
                    {col}
                    </th>
                ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
                {dataset.preview.map((row, i) => (
                <tr key={i} className="group hover:bg-zinc-800/30 transition-colors">
                    {row.map((cell, j) => (
                    <td key={j} className="px-6 py-3 text-sm whitespace-nowrap group-hover:text-slate-200 transition-colors">
                        {String(cell)}
                    </td>
                    ))}
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default DatasetPreview;