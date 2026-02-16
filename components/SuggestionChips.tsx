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
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group bg-zinc-800/50 backdrop-blur-sm border border-white/5 rounded-xl px-4 py-3 hover:bg-zinc-700/50 hover:border-white/10 transition-all duration-200 cursor-pointer text-left text-slate-300 text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5"
          >
            <span className="font-medium text-slate-200">{s.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;