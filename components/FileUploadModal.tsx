
import React, { useState, useEffect, useCallback, useRef } from 'react';
import FileCsvIcon from './icons/FileCsvIcon';
import AlertTriangleIcon from './icons/AlertTriangleIcon';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  file: File | null;
  onUploadComplete: (file: File) => void;
  validationError: string | null;
}

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

type UploadStatus = 'uploading' | 'success' | 'failed';

const FileUploadModal: React.FC<ModalProps> = ({ isOpen, onClose, file, onUploadComplete, validationError }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<UploadStatus>('uploading');
  const [networkErrorMessage, setNetworkErrorMessage] = useState<string | null>(null);
  const intervalRef = useRef<number | null>(null);

  const onUploadCompleteRef = useRef(onUploadComplete);
  onUploadCompleteRef.current = onUploadComplete;

  const cleanupInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const handleUpload = useCallback(() => {
    if (!file || validationError) return;

    cleanupInterval();
    setProgress(0);
    setStatus('uploading');
    setNetworkErrorMessage(null);

    intervalRef.current = window.setInterval(() => {
      setProgress(prev => {
        // Randomly fail the upload
        if (prev > 40 && prev < 90 && Math.random() < 0.08) {
          cleanupInterval();
          setStatus('failed');
          setNetworkErrorMessage('Network error: The connection was unexpectedly closed.');
          return prev;
        }

        if (prev >= 100) {
          cleanupInterval();
          setStatus('success');
          setTimeout(() => {
            if (file) onUploadCompleteRef.current(file);
          }, 600);
          return 100;
        }

        // Simulate variable upload speed
        const increment = Math.random() * 10 + 5;
        return Math.min(prev + increment, 100);
      });
    }, 150);
  }, [file, validationError]);

  useEffect(() => {
    if (isOpen && file && !validationError) {
      handleUpload();
    }
    return () => {
      cleanupInterval();
    };
  }, [isOpen, file, validationError, handleUpload]);

  if (!isOpen || !file) return null;
  
  // Render a specific UI for pre-upload validation errors
  if (validationError) {
    return (
      <div
        className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in-fast"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="bg-[#111111] border border-white/10 rounded-xl w-full max-w-md m-4">
          <div className="p-6">
            <h3 id="modal-title" className="text-lg font-semibold text-white mb-6">
              Upload Error
            </h3>
            
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg mb-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-slate-700 rounded-md">
                    <FileCsvIcon className="w-6 h-6 text-slate-300" />
                </div>
                <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-medium text-slate-200 truncate">{file.name}</p>
                    <p className="text-xs text-slate-400">{formatBytes(file.size)}</p>
                </div>
            </div>

            <div className="flex items-start gap-3 text-sm bg-red-500/10 text-red-300 p-4 rounded-md border border-red-500/20">
                <AlertTriangleIcon className="w-6 h-6 flex-shrink-0 mt-0.5 text-red-400" />
                <p>{validationError}</p>
            </div>
          </div>
          <div className="bg-black/20 px-6 py-3 flex justify-end gap-3 border-t border-white/10">
            <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-semibold text-slate-200 bg-white/10 rounded-md hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
                Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Render the upload progress UI
  const getStatusInfo = () => {
    switch(status) {
        case 'success':
            return { text: 'Upload Complete', textColor: 'text-green-400', barColor: 'bg-green-500' };
        case 'failed':
            return { text: 'Upload Failed', textColor: 'text-red-400', barColor: 'bg-red-500' };
        case 'uploading':
        default:
            return { text: 'Uploading...', textColor: 'text-slate-300', barColor: 'bg-blue-500' };
    }
  };

  const { text, textColor, barColor } = getStatusInfo();

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in-fast"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-[#111111] border border-white/10 rounded-xl w-full max-w-md m-4">
        <div className="p-6">
          <h3 id="modal-title" className="text-lg font-semibold text-white mb-6">
            Uploading File
          </h3>

          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg">
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-slate-700 rounded-md">
              <FileCsvIcon className="w-6 h-6 text-slate-300" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-slate-200 truncate">{file.name}</p>
              <p className="text-xs text-slate-400">{formatBytes(file.size)}</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between items-center text-sm mb-2">
              <span className={`font-medium ${textColor}`}>{text}</span>
              <span className="text-slate-400">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all duration-200 ease-linear ${barColor}`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {status === 'failed' && (
            <div className="mt-4 flex items-start gap-3 text-sm bg-red-500/10 text-red-400 p-3 rounded-md border border-red-500/20">
                <AlertTriangleIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <p>{networkErrorMessage}</p>
            </div>
        )}
        </div>

        <div className="bg-black/20 px-6 py-3 flex justify-end gap-3 border-t border-white/10">
          {status === 'failed' ? (
            <>
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-semibold text-slate-200 bg-white/10 rounded-md hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                >
                    Close
                </button>
                <button
                    type="button"
                    onClick={handleUpload}
                    className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                    Retry
                </button>
            </>
          ) : (
            <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-semibold text-slate-200 bg-white/10 rounded-md hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                disabled={status === 'success'}
            >
                Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUploadModal;
