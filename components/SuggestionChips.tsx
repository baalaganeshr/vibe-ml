
import React from 'react';

const suggestions = [
  { 
    title: 'Predict customer churn', 
    prompt: 'Predict which customers are likely to cancel their service.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-rose-400"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>
    )
  },
  { 
    title: 'Forecast sales', 
    prompt: 'Forecast future sales based on historical data.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
    )
  },
  { 
    title: 'Score leads', 
    prompt: 'Score leads to find which are most likely to convert.',
    icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    )
  },
];

interface ExampleUseCasesProps {
  onSendMessage: (text: string) => void;
}

const ExampleUseCases: React.FC<ExampleUseCasesProps> = ({ onSendMessage }) => {
  return (
    <div className="px-4 sm:px-8 pb-4 sm:pb-8 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <p className="text-sm text-slate-400 mb-4 font-medium">Or, try an example:</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map((s) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group flex flex-col items-start gap-2 bg-zinc-800/50 backdrop-blur-sm border border-white/5 rounded-xl p-4 hover:bg-zinc-800/80 hover:border-white/10 transition-all duration-300 cursor-pointer text-left shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <div className="p-2 bg-black/20 rounded-lg group-hover:bg-black/30 transition-colors">
                {s.icon}
            </div>
            <div>
                <span className="block text-slate-200 font-medium text-sm group-hover:text-white transition-colors">{s.title}</span>
                <span className="block text-slate-500 text-xs mt-1 leading-snug">{s.prompt}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;
