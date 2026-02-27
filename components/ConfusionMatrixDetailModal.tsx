import React from 'react';

interface DataPoint {
  [key: string]: string | number;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  data: DataPoint[];
  headers: string[];
}

const ConfusionMatrixDetailModal: React.FC<ModalProps> = ({ isOpen, onClose, title, data, headers }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-zinc-900/95 border border-white/10 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col m-4 backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/5">
          <h3 id="modal-title" className="text-lg font-semibold text-white tracking-tight">{title} <span className="text-slate-400 font-normal text-sm ml-2">({data.length} samples)</span></h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:bg-white/10"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content - Table */}
        <div className="overflow-y-auto p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr>
                  {headers.map((header) => (
                    <th key={header} scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    {Object.values(row).map((cell, j) => (
                      <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfusionMatrixDetailModal;