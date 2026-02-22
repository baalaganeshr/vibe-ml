import React from 'react';
import { ZapIcon, ActivityIcon, TargetIcon } from './icons/StatsIcons';

const suggestions = [
  { 
    title: 'Predict Churn',
    prompt: 'Predict which customers are likely to cancel their service.',
    Icon: ActivityIcon,
    color: 'text-rose-400',
    bg: 'group-hover:bg-rose-500/20'
  },
  { 
    title: 'Forecast Sales',
    prompt: 'Forecast future sales based on historical data.',
    Icon: TargetIcon,
    color: 'text-emerald-400',
    bg: 'group-hover:bg-emerald-500/20'
  },
  { 
    title: 'Score Leads',
    prompt: 'Score leads to find which are most likely to convert.',
    Icon: ZapIcon,
    color: 'text-amber-400',
    bg: 'group-hover:bg-amber-500/20'
  },
];

interface ExampleUseCasesProps {
  onSendMessage: (text: string) => void;
}

const ExampleUseCases: React.FC<ExampleUseCasesProps> = ({ onSendMessage }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4 animate-fade-in" style={{ animationDelay: '200ms' }}>
      <p className="text-xs uppercase tracking-wider font-semibold text-zinc-600 mb-3 px-1">Try an example</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {suggestions.map((s, idx) => (
          <button
            key={s.title}
            onClick={() => onSendMessage(s.prompt)}
            className="group flex items-center sm:block gap-4 bg-zinc-900/40 border border-white/5 rounded-2xl p-4 hover:bg-zinc-800/60 hover:border-white/10 transition-all duration-300 hover:-translate-y-0.5 text-left shadow-sm hover:shadow-md backdrop-blur-sm"
            style={{ transitionDelay: `${idx * 50}ms` }}
          >
            <div className={`p-2.5 rounded-xl bg-zinc-800/50 w-fit ${s.bg} transition-colors duration-300 mb-0 sm:mb-3`}>
               <s.Icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
                <h3 className="text-zinc-200 font-medium text-sm mb-1 group-hover:text-white transition-colors">{s.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed group-hover:text-zinc-400 transition-colors line-clamp-2">{s.prompt}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleUseCases;
