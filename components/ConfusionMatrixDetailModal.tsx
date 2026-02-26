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
      className="fixed inset-0 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-center z-[100] animate-fade-in-fast p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl relative overflow-hidden ring-1 ring-white/5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/5 bg-zinc-900/50 backdrop-blur-sm sticky top-0 z-20">
          <h3 id="modal-title" className="text-xl font-bold text-zinc-100 flex items-center gap-3">
            {title}
            <span className="px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-400 text-xs font-medium border border-white/5">
                {data.length} samples
            </span>
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-zinc-400 hover:bg-white/10 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content - Table */}
        <div className="flex-1 overflow-auto custom-scrollbar bg-zinc-900/30">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 z-10 bg-zinc-900/95 backdrop-blur-xl border-b border-white/5 shadow-sm">
                <tr>
                  {headers.map((header) => (
                    <th key={header} scope="col" className="px-6 py-4 text-left text-xs font-semibold text-zinc-500 uppercase tracking-wider whitespace-nowrap">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.map((row, i) => (
                  <tr key={i} className="hover:bg-indigo-500/5 transition-colors duration-150 group">
                    {Object.values(row).map((cell, j) => (
                      <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-zinc-300 font-light group-hover:text-zinc-100">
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
  );
};

export default ConfusionMatrixDetailModal;
