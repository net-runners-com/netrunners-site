import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../common/Button';
import { profile } from '../../data/profile';

export const Hero: React.FC = () => {
  const { t } = useTranslation();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center" aria-label="Hero section">
      {/* Content */}
      <article className="relative z-10 text-center px-4 animate-fade-in">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-text-light dark:text-white mb-4">
          {profile.name}
        </h1>
        
        <p className="text-base md:text-lg text-text-light-secondary dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          {t('hero.tagline')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToSection('portfolio')}
          >
            {t('hero.viewProjects')}
          </Button>
          <Button
            variant="primary"
            size="lg"
            onClick={() => scrollToSection('contact')}
          >
            {t('hero.contact')}
          </Button>
        </div>
      </article>
      
      {/* Scroll Indicator */}
      <nav className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce" aria-label="Scroll to next section">
        <button
          onClick={() => scrollToSection('about')}
          className="p-2 text-neon-green hover:text-neon-green-dark transition-colors"
          aria-label="Scroll down"
        >
          <ChevronDown size={32} />
        </button>
      </nav>
    </section>
  );
};

