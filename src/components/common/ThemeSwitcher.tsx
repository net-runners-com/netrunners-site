import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  
  const isDark = theme === 'dark';
  
  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex h-9 w-[72px] items-center rounded-full bg-bg-light-secondary dark:bg-bg-dark-tertiary border-2 border-border-light dark:border-gray-700 transition-colors hover:border-neon-green/50"
      aria-label="Toggle theme"
    >
      {/* Sliding background */}
      <span
        className={`absolute h-7 w-8 rounded-full bg-neon-green transition-transform duration-300 ${
          isDark ? 'translate-x-9' : 'translate-x-1'
        }`}
      />
      
      {/* Light mode icon */}
      <span
        className={`relative z-10 flex-1 flex items-center justify-center transition-colors ${
          !isDark ? 'text-bg-dark' : 'text-text-light-secondary dark:text-gray-400'
        }`}
      >
        <Sun size={16} />
      </span>
      
      {/* Dark mode icon */}
      <span
        className={`relative z-10 flex-1 flex items-center justify-center transition-colors ${
          isDark ? 'text-bg-dark' : 'text-text-light-secondary dark:text-gray-400'
        }`}
      >
        <Moon size={16} />
      </span>
    </button>
  );
};

