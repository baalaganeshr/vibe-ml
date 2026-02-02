import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-30 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out border-b border-white/5 bg-black/20 backdrop-blur-xl`}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 shadow-sm shadow-indigo-500/10">
            <MLBuddyIcon className="w-5 h-5 text-indigo-400" />
        </div>
        <h1 className="text-base font-medium text-slate-200 tracking-tight">ML Buddy</h1>
      </div>
       <div className="flex items-center gap-4">
        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-600/30 transition-colors">
            <span className="text-xs font-semibold">JD</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
