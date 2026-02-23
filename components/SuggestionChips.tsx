import React from 'react';

const suggestions = [
  { 
    title: 'Predict customer churn', 
    prompt: 'Predict which customers are likely to cancel their service.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" x2="23" y1="8" y2="13"/><line x1="23" x2="18" y1="8" y2="13"/></svg>
    )
  },
  { 
    title: 'Forecast sales', 
    prompt: 'Forecast future sales based on historical data.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>
    )
  },
  { 
    title: 'Score leads', 
    prompt: 'Score leads to find which are most likely to convert.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    )
  },
];

interface ExampleUseCasesProps {
  onSendMessage: (text: string) => void;
}

const ExampleUseCases: React.FC<ExampleUseCasesProps> = ({ onSendMessage }) => {
  return (
    <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
      <p className="text-sm font-medium text-slate-500 mb-3 px-1">Try an example:</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group flex flex-col items-start gap-2 bg-zinc-800/40 backdrop-blur-sm border border-white/5 rounded-xl p-4 hover:bg-zinc-800/60 hover:border-white/10 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 transition-all duration-300 cursor-pointer text-left w-full"
          >
            <div className="p-2 bg-white/5 rounded-lg text-indigo-400 group-hover:text-indigo-300 group-hover:bg-indigo-500/10 transition-colors">
                {s.icon}
            </div>
            <div>
                <span className="block text-slate-200 font-medium text-sm mb-0.5 group-hover:text-white transition-colors">{s.title}</span>
                <span className="block text-slate-500 text-xs line-clamp-2 group-hover:text-slate-400 transition-colors">{s.prompt}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;