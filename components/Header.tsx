import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-3 group cursor-default">
        <div className="relative">
             <div className="absolute -inset-1 bg-indigo-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <MLBuddyIcon className="relative w-6 h-6 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
        </div>
        <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-white tracking-tight group-hover:text-zinc-100 transition-colors">ML Buddy</h1>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">Beta</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
