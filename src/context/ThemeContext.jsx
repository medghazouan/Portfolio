import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Set initial theme based on system preference or local storage
  useEffect(() => {
    const savedMode = localStorage.getItem('isDarkMode');
    if (savedMode !== null) {
      setIsDarkMode(savedMode === 'true');
    } else {
      setIsDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  // Sync state to local storage and apply body class
  useEffect(() => {
    localStorage.setItem('isDarkMode', isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const themeClasses = {
    bg: isDarkMode ? 'bg-slate-950' : 'bg-gray-50',
    text: isDarkMode ? 'text-gray-200' : 'text-gray-800',
    textSecondary: isDarkMode ? 'text-gray-400' : 'text-gray-600',
    textHeading: isDarkMode ? 'text-white' : 'text-gray-900',
    cardBg: isDarkMode ? 'bg-white/5' : 'bg-white',
    border: isDarkMode ? 'border-white/10' : 'border-gray-200',
    hover: isDarkMode ? 'hover:bg-white/10' : 'hover:bg-gray-100',
    navBg: isDarkMode ? 'bg-slate-950/80 backdrop-blur-xl border-b border-purple-500/20' : 'bg-white/80 backdrop-blur-xl border-b border-gray-200',
  };

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode, themeClasses }}>
      {children}
    </ThemeContext.Provider>
  );
};