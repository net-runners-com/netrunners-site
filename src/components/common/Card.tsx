import React from 'react';
import { CardProps } from '../../types/common';

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = true 
}) => {
  const baseClasses = 'bg-bg-light-secondary dark:bg-bg-dark-tertiary border border-border-light dark:border-gray-800 rounded-lg p-6 transition-all duration-300';
  const hoverClasses = hover ? 'hover:border-neon-green/50 hover:shadow-glow' : '';
  
  return (
    <div className={`${baseClasses} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};

