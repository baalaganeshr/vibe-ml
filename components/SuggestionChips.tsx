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
    <div className="flex flex-col items-center animate-fade-in" style={{ animationDelay: '200ms' }}>
      <p className="text-sm font-medium text-slate-500 mb-4 tracking-wide uppercase">Example use cases</p>
      <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group bg-zinc-800/80 backdrop-blur-md border border-white/5 rounded-full px-5 py-2.5 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer text-slate-300 text-sm shadow-sm focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-indigo-500"
            aria-label={`Try example: ${s.title}`}
            title={`Try example: ${s.title}`}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;