
import React from 'react';

interface LoaderProps {
  text: string;
}

export const Loader: React.FC<LoaderProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-800/50 rounded-lg border border-slate-700">
      <div className="w-12 h-12 border-4 border-slate-500 border-t-brand-primary rounded-full animate-spin mb-4"></div>
      <p className="text-lg font-semibold text-slate-200">{text}</p>
      <div className="mt-2 w-48 h-2 bg-slate-700 rounded-full overflow-hidden">
        <div className="h-full bg-brand-primary animate-pulse-fast" style={{ width: '40%' }}></div>
      </div>
    </div>
  );
};
