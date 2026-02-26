import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col pt-24 pb-8 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
            <h2 className="text-2xl font-bold text-zinc-100 tracking-tight">Data Preview</h2>
            <p className="text-zinc-400 text-sm mt-1">Review the structure of your uploaded dataset.</p>
        </div>

        <div className="flex items-center gap-3 text-sm">
             <div className="px-3 py-1.5 bg-zinc-900/50 backdrop-blur rounded-lg border border-white/5 flex items-center gap-2 shadow-sm">
                 <span className="text-zinc-500 uppercase text-[10px] font-bold tracking-wider">File</span>
                 <span className="text-zinc-200 font-mono truncate max-w-[120px]" title={dataset.filename}>{dataset.filename}</span>
             </div>
             <div className="hidden sm:flex items-center gap-3">
                 <div className="px-3 py-1.5 bg-zinc-900/50 backdrop-blur rounded-lg border border-white/5 flex items-center gap-2 shadow-sm">
                     <span className="text-zinc-500 uppercase text-[10px] font-bold tracking-wider">Rows</span>
                     <span className="text-zinc-200 font-mono">{dataset.rows.toLocaleString()}</span>
                 </div>
                 <div className="px-3 py-1.5 bg-zinc-900/50 backdrop-blur rounded-lg border border-white/5 flex items-center gap-2 shadow-sm">
                     <span className="text-zinc-500 uppercase text-[10px] font-bold tracking-wider">Cols</span>
                     <span className="text-zinc-200 font-mono">{dataset.columns.length}</span>
                 </div>
             </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden rounded-xl border border-white/5 bg-zinc-900/30 backdrop-blur-md shadow-inner relative group">
        <div className="absolute inset-0 overflow-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[600px]">
                <thead className="sticky top-0 z-10 bg-zinc-900/95 backdrop-blur-xl border-b border-white/5 shadow-sm">
                    <tr>
                    {dataset.columns.map((col, i) => (
                        <th
                        key={i}
                        scope="col"
                        className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider whitespace-nowrap"
                        >
                        {col}
                        </th>
                    ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5 bg-transparent">
                    {dataset.preview.map((row, i) => (
                    <tr key={i} className="hover:bg-indigo-500/5 transition-colors duration-150 group/row">
                        {row.map((cell, j) => (
                        <td key={j} className="px-6 py-3.5 whitespace-nowrap text-sm text-zinc-300 font-light group-hover/row:text-zinc-100 transition-colors">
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
