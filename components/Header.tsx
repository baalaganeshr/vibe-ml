import React from 'react';
import MLBuddyIcon from './icons/MLBuddyIcon';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 flex h-16 flex-shrink-0 items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`p-1.5 rounded-lg transition-colors duration-300 ${isScrolled ? 'bg-indigo-500/10 text-indigo-400' : 'bg-transparent text-white'}`}>
            <MLBuddyIcon className="w-5 h-5" />
        </div>
        <div className="flex items-center gap-2">
            <h1 className="text-sm font-semibold text-zinc-100 tracking-wide uppercase">ML Buddy</h1>
            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 uppercase tracking-wider">Beta</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
          {/* Right side actions if needed in future */}
      </div>
    </header>
  );
};

export default Header;