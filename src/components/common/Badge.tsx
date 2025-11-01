import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neon' | 'default' | 'outline';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default',
  className = '' 
}) => {
  const baseClasses = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-all duration-300';
  
  const variantClasses = {
    neon: 'bg-neon-green/20 text-neon-green border border-neon-green/50',
    default: 'bg-bg-light dark:bg-gray-800 text-text-light dark:text-gray-300 border border-border-light dark:border-gray-700',
    outline: 'bg-transparent text-text-light-secondary dark:text-gray-400 border border-border-light dark:border-gray-700',
  };
  
  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};




