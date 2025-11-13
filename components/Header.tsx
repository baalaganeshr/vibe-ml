import React from 'react';
import ThemeSwitcher from './ThemeSwitcher';
import VibeIcon from './icons/VibeIcon';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-slate-900/80 backdrop-blur-sm border-b border-slate-800 flex-shrink-0 z-10">
      <div className="flex items-center gap-3">
        <VibeIcon className="w-7 h-7 text-emerald-500" />
        <h1 className="text-xl font-bold text-slate-200">
          Vibe ML
        </h1>
      </div>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;