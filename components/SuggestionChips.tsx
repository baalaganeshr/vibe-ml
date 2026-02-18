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
    <div className="px-4 sm:px-8 pb-4 sm:pb-6 animate-fade-in w-full max-w-3xl mx-auto" style={{ animationDelay: '200ms' }}>
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-3 ml-1">Try an example</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group relative bg-zinc-800/40 hover:bg-zinc-800/80 backdrop-blur-sm border border-white/5 hover:border-indigo-500/30 rounded-xl px-4 py-3 transition-all duration-300 cursor-pointer text-left hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
          >
            <span className="block text-slate-200 font-medium text-sm mb-0.5 group-hover:text-indigo-300 transition-colors">{s.title}</span>
            <span className="block text-slate-500 text-xs line-clamp-1 group-hover:text-slate-400 transition-colors">{s.prompt}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;
