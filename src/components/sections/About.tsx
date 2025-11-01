import React from 'react';
import { useTranslation } from 'react-i18next';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { profile } from '../../data/profile';
import { skills } from '../../data/skills';

export const About: React.FC = () => {
  const { t } = useTranslation();
  
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);
  
  return (
    <section id="about" className="py-20 md:py-32 bg-bg-light dark:bg-bg-dark" aria-label="About section">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t('about.subtitle')}>
          {t('about.title')}
        </SectionTitle>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {/* Profile */}
          <Card className="animate-slide-up">
            <h3 className="text-2xl font-bold text-text-light dark:text-white mb-4 flex items-center">
              <span className="text-neon-green mr-2">●</span>
              {t('about.profile')}
            </h3>
            <p className="text-text-light dark:text-gray-300 leading-relaxed">
              {t('about.profileDescription')}
            </p>
          </Card>

          {/* Experience */}
          <Card className="animate-slide-up">
            <h3 className="text-2xl font-bold text-text-light dark:text-white mb-4 flex items-center">
              <span className="text-neon-green mr-2">●</span>
              {t('about.experience')}
            </h3>
            <div className="space-y-6">
              {profile.experience.map((exp, index) => (
                <div key={index} className="relative pl-6 border-l-2 border-neon-green/30">
                  <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-neon-green"></div>
                  <p className="text-sm text-text-light-secondary dark:text-gray-500 mb-1">
                    {t(`experience.${exp.id}.period`)}
                  </p>
                  <h4 className="text-lg font-semibold text-text-light dark:text-white">
                    {t(`experience.${exp.id}.company`)}
                  </h4>
                  <p className="text-text-light dark:text-gray-400 text-sm leading-relaxed">
                    {t(`experience.${exp.id}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
        
        {/* Skills */}
        <div className="mb-8">
          <h3 className="text-3xl font-bold text-text-light dark:text-white mb-8 text-center">
            <span className="text-neon-green">●</span> {t('about.skills')}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <Card 
                key={category} 
                className="animate-slide-up"
              >
                <h4 className="text-lg font-semibold text-neon-green mb-4">
                  {category}
                </h4>
                <div className="space-y-3">
                  {categorySkills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-text-light dark:text-white text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-text-light-secondary dark:text-gray-500">{skill.level}</span>
                      </div>
                      {skill.yearsOfExperience && (
                        <p className="text-xs text-text-light-secondary dark:text-gray-600">
                          {t('about.yearsExp', { years: skill.yearsOfExperience })}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

