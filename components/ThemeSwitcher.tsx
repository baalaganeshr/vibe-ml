import React, { useEffect } from 'react';

const ThemeSwitcher: React.FC = () => {
  useEffect(() => {
    // Enforce dark theme
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }, []);

  // The switcher UI is no longer needed, so we render nothing.
  return null;
};

export default ThemeSwitcher;
