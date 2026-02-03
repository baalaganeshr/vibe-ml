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
    <div className="pb-4 sm:pb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 ml-1">Try an example</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map((s, i) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group flex flex-col items-start p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-indigo-500/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-left shadow-lg shadow-black/20"
            style={{ animationDelay: `${200 + i * 50}ms` }}
          >
            <span className="text-slate-200 font-medium mb-1 group-hover:text-indigo-300 transition-colors">{s.title}</span>
            <span className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{s.prompt}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;
