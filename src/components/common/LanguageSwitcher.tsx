import React from 'react';
import { useTranslation } from 'react-i18next';

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  
  const toggleLanguage = () => {
    const newLang = i18n.language === 'ja' ? 'en' : 'ja';
    i18n.changeLanguage(newLang);
  };
  
  const isJapanese = i18n.language === 'ja';
  
  return (
    <button
      onClick={toggleLanguage}
      className="relative inline-flex h-9 w-[72px] items-center rounded-full bg-bg-light-secondary dark:bg-bg-dark-tertiary border-2 border-border-light dark:border-gray-700 transition-colors hover:border-neon-green/50"
      aria-label="Toggle language"
    >
      {/* Sliding background */}
      <span
        className={`absolute h-7 w-8 rounded-full bg-neon-green transition-transform duration-300 ${
          isJapanese ? 'translate-x-1' : 'translate-x-9'
        }`}
      />
      
      {/* JA label */}
      <span
        className={`relative z-10 flex-1 text-xs font-bold transition-colors ${
          isJapanese ? 'text-bg-dark' : 'text-text-light-secondary dark:text-gray-400'
        }`}
      >
        JA
      </span>
      
      {/* EN label */}
      <span
        className={`relative z-10 flex-1 text-xs font-bold transition-colors ${
          !isJapanese ? 'text-bg-dark' : 'text-text-light-secondary dark:text-gray-400'
        }`}
      >
        EN
      </span>
    </button>
  );
};

