import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col p-2">
      <div className="flex items-end justify-between mb-6">
        <div>
            <h2 className="text-2xl font-bold text-white mb-1 tracking-tight">Data Preview</h2>
            <p className="text-slate-400">A sample of your uploaded data.</p>
        </div>
        <div className="flex gap-4 text-sm text-slate-400 bg-white/5 px-4 py-2 rounded-lg border border-white/5">
            <div><span className="text-slate-500 mr-2">Rows</span> <span className="text-white font-mono">{dataset.rows.toLocaleString()}</span></div>
            <div className="w-px bg-white/10"></div>
            <div><span className="text-slate-500 mr-2">Columns</span> <span className="text-white font-mono">{dataset.columns.length}</span></div>
        </div>
      </div>

      <div className="flex-grow overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0A] shadow-inner relative">
         {/* Filename badge */}
         <div className="absolute top-0 right-0 m-2 z-20">
             <span className="text-xs font-mono bg-black/60 text-slate-300 px-2 py-1 rounded border border-white/5 backdrop-blur-md">{dataset.filename}</span>
         </div>

        <div className="h-full overflow-auto">
            <table className="min-w-full border-collapse text-left text-sm">
            <thead className="sticky top-0 z-10 bg-[#0A0A0A]/90 backdrop-blur-md shadow-sm">
                <tr>
                {dataset.columns.map((col, i) => (
                    <th
                    key={i}
                    scope="col"
                    className="whitespace-nowrap px-6 py-4 font-semibold text-slate-300 border-b border-white/10 first:pl-8"
                    >
                    {col}
                    </th>
                ))}
                </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-transparent">
                {dataset.preview.map((row, i) => (
                <tr key={i} className="hover:bg-indigo-500/5 transition-colors even:bg-white/[0.02]">
                    {row.map((cell, j) => (
                    <td key={j} className="whitespace-nowrap px-6 py-3 text-slate-400 first:pl-8 font-mono text-xs">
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
