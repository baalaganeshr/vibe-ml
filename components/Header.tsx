import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-30 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out ${
        isScrolled
          ? 'border-b border-white/5 bg-zinc-900/60 backdrop-blur-md supports-[backdrop-filter]:bg-zinc-900/60'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-indigo-500/20 rounded-lg">
            <MLBuddyIcon className="w-5 h-5 text-indigo-400" />
        </div>
        <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-white tracking-tight">ML Buddy</h1>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 uppercase tracking-wide">Beta</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Documentation</button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-600 ring-2 ring-white/10 shadow-lg"></div>
      </div>
    </header>
  );
};

export default Header;