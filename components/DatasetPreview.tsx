import React from 'react';
import { type Dataset } from '../types';

interface DatasetPreviewProps {
  dataset: Dataset;
}

const DatasetPreview: React.FC<DatasetPreviewProps> = ({ dataset }) => {
  return (
    <div className="animate-fade-in h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Data Preview</h2>
            <p className="text-slate-400">A sample of your uploaded data.</p>
          </div>
           <div className="flex items-center gap-4 text-sm text-slate-400 bg-slate-900/50 p-2 rounded-lg border border-white/5">
                <div><strong className="font-semibold text-slate-300">File:</strong> <span className="ml-1 font-mono text-indigo-400">{dataset.filename}</span></div>
                <div className="w-px h-4 bg-white/10"></div>
                <div><strong className="font-semibold text-slate-300">Rows:</strong> <span className="ml-1">{dataset.rows.toLocaleString()}</span></div>
                <div className="w-px h-4 bg-white/10"></div>
                <div><strong className="font-semibold text-slate-300">Columns:</strong> <span className="ml-1">{dataset.columns.length}</span></div>
            </div>
      </div>

      <div className="overflow-hidden flex-grow rounded-2xl border border-white/5 bg-[#0A0A0A]/50 backdrop-blur-sm shadow-inner relative">
        <div className="overflow-auto h-full absolute inset-0">
            <table className="min-w-full border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-[#111]/90 backdrop-blur-md border-b border-white/10 shadow-sm">
                <tr>
                  {dataset.columns.map((col, i) => (
                    <th
                      key={i}
                      scope="col"
                      className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {dataset.preview.map((row, i) => (
                  <tr key={i} className="group hover:bg-indigo-500/5 transition-colors duration-150">
                    {row.map((cell, j) => (
                      <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-slate-400 group-hover:text-slate-200 transition-colors">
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
