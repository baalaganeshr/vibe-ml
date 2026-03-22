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
      <p className="text-sm text-slate-400 mb-4">Or, try an example:</p>
      <div className="flex flex-wrap gap-3">
        {suggestions.map((s) => (
          <button
            type="button"
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            aria-label={`Try example: ${s.prompt}`}
            title={s.prompt}
            className="group bg-zinc-800/80 backdrop-blur-md border border-white/5 rounded-full px-5 py-2.5 hover:bg-white/10 hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-left text-slate-300 text-sm shadow-sm focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none ring-offset-zinc-900"
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;