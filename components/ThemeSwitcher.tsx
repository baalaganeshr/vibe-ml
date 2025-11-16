import React, { useEffect } from 'react';

const ThemeSwitcher: React.FC = () => {
  useEffect(() => {
    // Enforce dark theme
    if (!document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.add('dark');
    }
    localStorage.setItem('theme', 'dark');
  }, []);

  // The switcher UI is no longer needed as dark theme is enforced.
  return null;
};

export default ThemeSwitcher;