import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col p-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-1 tracking-tight">Data Preview</h2>
            <p className="text-zinc-500 text-sm">A sample of your uploaded data.</p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-medium">
             <div className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5 text-zinc-300 flex items-center gap-2">
                 <span className="text-zinc-500">File</span>
                 <span className="font-mono text-indigo-400">{dataset.filename}</span>
             </div>
             <div className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5 text-zinc-300 flex items-center gap-2">
                 <span className="text-zinc-500">Rows</span>
                 <span>{dataset.rows.toLocaleString()}</span>
             </div>
             <div className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5 text-zinc-300 flex items-center gap-2">
                 <span className="text-zinc-500">Cols</span>
                 <span>{dataset.columns.length}</span>
             </div>
          </div>
      </div>

      <div className="overflow-hidden flex-grow rounded-2xl border border-white/5 bg-zinc-900/30 shadow-inner flex flex-col relative">
        <div className="absolute inset-0 overflow-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
            <table className="min-w-full text-left">
            <thead className="sticky top-0 z-10 bg-zinc-950/90 backdrop-blur-md shadow-sm ring-1 ring-white/5">
                <tr>
                {dataset.columns.map((col, i) => (
                    <th
                    key={i}
                    scope="col"
                    className="px-6 py-4 text-xs font-semibold text-zinc-400 uppercase tracking-wider border-b border-white/5"
                    >
                    {col}
                    </th>
                ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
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
    </div>
  );
};

export default DatasetPreview;