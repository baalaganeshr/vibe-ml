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
          ? 'border-b border-white/5 bg-black/40 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-lg bg-white/5 border border-white/5">
             <MLBuddyIcon className="w-5 h-5 text-indigo-400" />
        </div>
        <h1 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
            ML Buddy
            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">Beta</span>
        </h1>
      </div>

      {/* Right side - placeholder for future controls or user profile */}
      <div className="flex items-center gap-4">
          {/* Could add theme toggle here if needed, but it's not in the plan */}
      </div>
    </header>
  );
};

export default Header;
