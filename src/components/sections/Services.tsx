import React from 'react';
import { Code, Smartphone, Users, Settings, LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { services } from '../../data/services';

const iconMap: Record<string, LucideIcon> = {
  Code,
  Smartphone,
  Users,
  Settings,
};

export const Services: React.FC = () => {
  const { t } = useTranslation();
  
  return (
    <section id="services" className="py-20 md:py-32 bg-bg-light-secondary dark:bg-bg-dark-secondary" aria-label="Services section">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t('services.subtitle')}>
          {t('services.title')}
        </SectionTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Code;
            
            return (
              <Card 
                key={service.id}
                className="animate-slide-up"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="p-3 bg-neon-green/10 rounded-lg border border-neon-green/30">
                    <Icon size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-text-light dark:text-white mb-2">
                      {t(`services.${service.id}.title`)}
                    </h3>
                    <p className="text-text-light-secondary dark:text-gray-400 text-sm">
                      {t(`services.${service.id}.description`)}
                    </p>
                  </div>
                </div>
                
                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-neon-green mb-3">{t('services.features')}</h4>
                  <ul className="space-y-2">
                    {Array.from({ length: service.featuresCount }).map((_, idx) => (
                      <li key={idx} className="text-sm text-text-light dark:text-gray-300 flex items-start">
                        <span className="text-neon-green mr-2 mt-1">▹</span>
                        <span>{t(`services.${service.id}.features.${idx + 1}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Technologies */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-neon-green mb-3">{t('services.technologies')}</h4>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: service.technologiesCount }).map((_, idx) => (
                      <Badge key={idx} variant="default">
                        {t(`services.${service.id}.technologies.${idx + 1}`)}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

