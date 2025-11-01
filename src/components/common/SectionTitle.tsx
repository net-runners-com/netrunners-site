import React from 'react';

interface SectionTitleProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({ 
  children, 
  subtitle,
  className = '' 
}) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
        <span className="inline-block bg-gradient-to-r from-neon-green to-accent-blue bg-clip-text text-transparent">
          {children}
        </span>
      </h2>
      {subtitle && (
        <p className="text-text-light-secondary dark:text-gray-400 text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
};




