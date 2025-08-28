
import React from 'react';
import { DocumentTextIcon, BookOpenIcon } from './Icons';

interface ResultDisplayProps {
  transcript: string;
  summary: string;
}

const ResultCard: React.FC<{ title: string; content: string; icon: React.ReactNode }> = ({ title, content, icon }) => (
  <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
    <div className="flex items-center gap-3 mb-4">
      {icon}
      <h3 className="text-xl font-semibold text-white">{title}</h3>
    </div>
    <div className="prose prose-invert prose-sm sm:prose-base max-w-none bg-slate-900/70 p-4 rounded-md h-80 overflow-y-auto border border-slate-600">
      {content.split('\n').map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ transcript, summary }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
      <ResultCard 
        title="Full Transcript" 
        content={transcript} 
        icon={<DocumentTextIcon className="w-7 h-7 text-brand-primary" />} 
      />
      <ResultCard 
        title="AI Summary" 
        content={summary} 
        icon={<BookOpenIcon className="w-7 h-7 text-brand-primary" />} 
      />
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if not available.
// For simplicity in this self-contained example, let's assume a basic setup.
// You can add this to index.html's style tag or tailwind.config.js
/*
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
*/
