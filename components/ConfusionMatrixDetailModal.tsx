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
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-[#111111] border border-white/10 rounded-xl w-full max-w-3xl max-h-[80vh] flex flex-col m-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-white/10">
          <h3 id="modal-title" className="text-lg font-semibold text-white">{title} ({data.length} samples)</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 transition-colors"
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
              <tbody className="divide-y divide-white/10">
                {data.map((row, i) => (
                  <tr key={i} className="hover:bg-white/5">
                    {Object.values(row).map((cell, j) => (
                      <td key={j} className="px-6 py-4 whitespace-nowrap text-sm text-slate-200">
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