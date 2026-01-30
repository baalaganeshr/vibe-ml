import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`sticky top-0 z-30 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out border-b ${
        isScrolled
          ? 'border-white/10 bg-[#050505]/80 backdrop-blur-md shadow-sm'
          : 'border-white/5 bg-transparent backdrop-blur-sm'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
          <MLBuddyIcon className="w-5 h-5 text-indigo-400" />
        </div>
        <h1 className="text-lg font-semibold text-white tracking-tight">ML Buddy</h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
          Help
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-[1px]">
          <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center">
            <span className="text-xs font-bold text-white">JD</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
