import React from 'react';

const suggestions = [
  { 
    title: 'Predict customer churn', 
    prompt: 'Predict which customers are likely to cancel their service.'
  },
  { 
    title: 'Forecast sales', 
    prompt: 'Forecast future sales based on historical data.'
  },
  { 
    title: 'Score leads', 
    prompt: 'Score leads to find which are most likely to convert.'
  },
];

interface ExampleUseCasesProps {
  onSendMessage: (text: string) => void;
}

const ExampleUseCases: React.FC<ExampleUseCasesProps> = ({ onSendMessage }) => {
  return (
    <div className="px-4 sm:px-8 pb-4 sm:pb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <p className="text-sm font-medium text-zinc-400 mb-4 px-1">Or, try an example:</p>
      <div className="flex flex-wrap gap-3">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group relative bg-zinc-900/40 hover:bg-zinc-800/60 border border-white/5 hover:border-indigo-500/30 rounded-xl px-4 py-3 transition-all duration-300 cursor-pointer text-left shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-zinc-200 group-hover:text-indigo-200 transition-colors">{s.title}</span>
                <svg className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors opacity-0 group-hover:opacity-100 transform translate-x-[-4px] group-hover:translate-x-0 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;