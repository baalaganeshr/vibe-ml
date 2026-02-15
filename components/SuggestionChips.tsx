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
    <div className="w-full max-w-2xl animate-fade-in" style={{ animationDelay: '200ms' }}>
      <p className="text-sm text-zinc-500 mb-3 text-center">Or, try an example:</p>
      <div className="flex flex-wrap justify-center gap-3">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-full px-4 py-2 hover:bg-zinc-800 hover:border-indigo-500/30 hover:text-indigo-300 transition-all duration-200 cursor-pointer text-sm text-zinc-400 font-medium shadow-sm hover:shadow-indigo-500/10"
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;
