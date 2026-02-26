import React from 'react';

const suggestions = [
  { 
    title: 'Predict customer churn', 
    prompt: 'Predict which customers are likely to cancel their service.',
    icon: (
      <svg className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    )
  },
  { 
    title: 'Forecast sales', 
    prompt: 'Forecast future sales based on historical data.',
    icon: (
      <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    )
  },
  { 
    title: 'Score leads', 
    prompt: 'Score leads to find which are most likely to convert.',
    icon: (
      <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  },
];

interface ExampleUseCasesProps {
  onSendMessage: (text: string) => void;
}

const ExampleUseCases: React.FC<ExampleUseCasesProps> = ({ onSendMessage }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map((s, i) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group relative flex flex-col gap-3 p-4 bg-zinc-900/40 backdrop-blur-sm border border-white/5 rounded-2xl text-left hover:bg-zinc-800/60 hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-lg hover:border-white/10"
            style={{ animationDelay: `${200 + i * 100}ms` }}
          >
            <div className="p-2 w-fit rounded-lg bg-zinc-800/50 group-hover:bg-zinc-700/50 transition-colors">
                {s.icon}
            </div>
            <div>
                <span className="block text-sm font-semibold text-zinc-200 mb-1 group-hover:text-white transition-colors">
                  {s.title}
                </span>
                <span className="block text-xs text-zinc-500 line-clamp-2 group-hover:text-zinc-400 transition-colors">
                  {s.prompt}
                </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;
