import React, { useState } from 'react';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SectionTitle } from '../common/SectionTitle';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { projects } from '../../data/projects';
import { Project, ProjectCategory, ProjectStatus } from '../../types/project';

export const Portfolio: React.FC = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'ALL'>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const categories: Array<ProjectCategory | 'ALL'> = [
    'ALL',
    ProjectCategory.WEB_APP,
    ProjectCategory.MOBILE_APP,
    ProjectCategory.SOFTWARE,
    ProjectCategory.CONSULTING,
  ];
  
  const filteredProjects = selectedCategory === 'ALL'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  // プロジェクトが空の場合はComing Soonを表示
  const isEmpty = projects.length === 0;
  
  const openProjectDetail = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };
  
  const closeProjectDetail = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };
  
  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };
  
  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };
  
  const getCategoryLabel = (category: ProjectCategory | 'ALL') => {
    if (category === 'ALL') return t('portfolio.all');
    return t(`portfolio.category.${category}`);
  };
  
  const getStatusLabel = (status: ProjectStatus) => {
    return t(`portfolio.status.${status}`);
  };
  
  return (
    <section id="portfolio" className="py-20 md:py-32 bg-bg-light dark:bg-bg-dark" aria-label="Portfolio section">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t('portfolio.subtitle')}>
          {t('portfolio.title')}
        </SectionTitle>
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-neon-green text-bg-dark shadow-glow'
                  : 'bg-bg-light-secondary dark:bg-bg-dark-tertiary text-text-light dark:text-gray-400 border border-border-light dark:border-gray-700 hover:border-neon-green/50'
              }`}
            >
              {getCategoryLabel(category)}
            </button>
          ))}
        </div>
        
        {/* Projects Grid or Coming Soon */}
        {isEmpty ? (
          <div className="text-center py-20">
            <div className="inline-block mb-6">
              <Badge variant="neon" className="text-2xl px-8 py-4">
                {t('portfolio.comingSoon')}
              </Badge>
            </div>
            <p className="text-text-light-secondary dark:text-gray-400 text-lg max-w-md mx-auto">
              {t('portfolio.comingSoonMessage')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openProjectDetail(project)}
            >
              <Card className="h-full">
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden rounded-lg mb-4">
                  <img
                    src={project.thumbnail}
                    alt={t(`portfolio.${project.id}.title`)}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <Badge variant="neon">{getStatusLabel(project.status)}</Badge>
                  </div>
                </div>
                
                {/* Content */}
                <div>
                  <Badge variant="neon" className="mb-3">
                    {getCategoryLabel(project.category)}
                  </Badge>

                  <h3 className="text-xl font-bold text-text-light dark:text-white mb-2 group-hover:text-neon-green transition-colors">
                    {t(`portfolio.${project.id}.title`)}
                  </h3>

                  <p className="text-text-light-secondary dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {t(`portfolio.${project.id}.description`)}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: Math.min(3, project.technologiesCount) }).map((_, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-bg-light dark:bg-gray-800 rounded text-text-light dark:text-gray-300"
                      >
                        {t(`portfolio.${project.id}.technologies.${idx + 1}`)}
                      </span>
                    ))}
                    {project.technologiesCount > 3 && (
                      <span className="text-xs px-2 py-1 text-text-light-secondary dark:text-gray-500">
                        +{project.technologiesCount - 3}
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          ))}
          </div>
        )}
      </div>
      
      {/* Project Detail Modal */}
      {selectedProject && (
        <Modal isOpen={!!selectedProject} onClose={closeProjectDetail}>
          <div className="space-y-6">
            {/* Image Gallery */}
              <div className="relative aspect-video bg-bg-light dark:bg-bg-dark rounded-lg overflow-hidden">
                <img
                  src={selectedProject.images[currentImageIndex]}
                  alt={`${t(`portfolio.${selectedProject.id}.title`)} - ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              
              {selectedProject.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                    aria-label={t('portfolio.details.previousImage')}
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
                    aria-label={t('portfolio.details.nextImage')}
                  >
                    <ChevronRight size={24} />
                  </button>
                  
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {selectedProject.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          idx === currentImageIndex ? 'bg-neon-green' : 'bg-gray-500'
                        }`}
                        aria-label={`${t('portfolio.details.goToImage')} ${idx + 1}`}
                        aria-current={idx === currentImageIndex ? 'true' : 'false'}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            
            {/* Project Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <Badge variant="neon" className="mb-2">{getCategoryLabel(selectedProject.category)}</Badge>
                  <h2 className="text-2xl md:text-3xl font-bold text-text-light dark:text-white">
                    {t(`portfolio.${selectedProject.id}.title`)}
                  </h2>
                </div>
                <Badge>{getStatusLabel(selectedProject.status)}</Badge>
              </div>
              
              <p className="text-text-light dark:text-gray-300 leading-relaxed mb-6 whitespace-pre-line">
                {t(`portfolio.${selectedProject.id}.longDescription`)}
              </p>
              
              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-bg-light dark:bg-bg-dark p-4 rounded-lg border border-border-light dark:border-gray-800">
                  <p className="text-sm text-text-light-secondary dark:text-gray-500 mb-1">{t('portfolio.details.duration')}</p>
                  <p className="text-text-light dark:text-white font-semibold">{t(`portfolio.${selectedProject.id}.duration`)}</p>
                </div>
                <div className="bg-bg-light dark:bg-bg-dark p-4 rounded-lg border border-border-light dark:border-gray-800">
                  <p className="text-sm text-text-light-secondary dark:text-gray-500 mb-1">{t('portfolio.details.role')}</p>
                  <p className="text-text-light dark:text-white font-semibold">{t(`portfolio.${selectedProject.id}.role`)}</p>
                </div>
              </div>
              
              {/* Highlights */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-neon-green mb-3">{t('portfolio.details.highlights')}</h3>
                <ul className="space-y-2">
                  {Array.from({ length: selectedProject.highlightsCount }).map((_, idx) => (
                    <li key={idx} className="text-text-light dark:text-gray-300 flex items-start">
                      <span className="text-neon-green mr-2 mt-1">✓</span>
                      <span>{t(`portfolio.${selectedProject.id}.highlights.${idx + 1}`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Technologies */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-neon-green mb-3">{t('portfolio.details.technologies')}</h3>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: selectedProject.technologiesCount }).map((_, idx) => (
                    <Badge key={idx} variant="default">{t(`portfolio.${selectedProject.id}.technologies.${idx + 1}`)}</Badge>
                  ))}
                </div>
              </div>
              
              {/* Links */}
              <div className="flex flex-wrap gap-4">
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button variant="primary">
                      <ExternalLink size={20} className="mr-2" />
                      {t('portfolio.details.viewSite')}
                    </Button>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button variant="outline">
                      <Github size={20} className="mr-2" />
                      {t('portfolio.details.viewGithub')}
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};

