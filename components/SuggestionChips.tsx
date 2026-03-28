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
    <div className="absolute bottom-[90px] left-0 right-0 px-4 sm:px-8 pb-2 animate-fade-in z-10 pointer-events-none" style={{ animationDelay: '200ms' }}>
      <p className="text-sm text-slate-400 mb-4 ml-2">Or, try an example:</p>
      <div className="flex flex-wrap gap-3 pointer-events-auto">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group bg-zinc-800/80 backdrop-blur-md border border-white/5 rounded-full px-5 py-2.5 hover:bg-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer text-left text-slate-300 text-sm hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-indigo-500 shadow-sm"
            aria-label={`Example: ${s.title}`}
            title={s.prompt}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;