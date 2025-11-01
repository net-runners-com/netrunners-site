import React from 'react';
import { Github, Twitter, Mail, Instagram, BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <footer className="bg-bg-light-secondary dark:bg-bg-dark-secondary border-t border-border-light dark:border-gray-800 py-12" role="contentinfo" aria-label="Site footer">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo.png" alt="NetRunners" className="h-8 w-8" />
              <span className="text-xl font-bold text-neon-green">
                NetRunners
              </span>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 dark:text-white font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              {[
                { id: 'home', label: t('nav.home') },
                { id: 'about', label: t('nav.about') },
                { id: 'services', label: t('nav.services') },
                { id: 'portfolio', label: t('nav.portfolio') },
                { id: 'contact', label: t('nav.contact') }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors text-sm"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Social Links */}
          <div>
            <h3 className="text-gray-900 dark:text-white font-semibold mb-4">{t('footer.connect')}</h3>
            <div className="flex space-x-4">
              {profile.social.github && (
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              )}
              {profile.social.twitter && (
                <a
                  href={profile.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors"
                  aria-label="X (Twitter)"
                >
                  <Twitter size={20} />
                </a>
              )}
              {profile.social.instagram && (
                <a
                  href={profile.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              )}
              {profile.social.zenn && (
                <a
                  href={profile.social.zenn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors"
                  aria-label="Zenn"
                >
                  <BookOpen size={20} />
                </a>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="p-2 text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors text-sm mt-4 block"
            >
              {profile.email}
            </a>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-border-light dark:border-gray-800 pt-8 text-center">
          <p className="text-text-light-secondary dark:text-gray-500 text-sm">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  );
};

