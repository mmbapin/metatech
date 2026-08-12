import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorAlertProps {
  message: string;
  onRetry: () => void;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({ message, onRetry }) => {
  return (
    <div className="min-h-screen bg-[#021B12] flex items-center justify-center p-6">
      <div className="bg-[#0b1f17] border border-red-500/30 rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-400">
          <AlertCircle size={36} />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold text-white">Backend Connection Error</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{message}</p>
        </div>

        <button
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#00FF75] text-[#021B12] font-bold rounded-full hover:bg-[#00e66a] transition-all hover:scale-105 shadow-lg w-full text-sm"
        >
          <RefreshCw size={18} />
          <span>Retry Connection</span>
        </button>
      </div>
    </div>
  );
};
