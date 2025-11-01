import React from 'react';
import { ButtonVariant, ButtonSize } from '../../types/common';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neon-green/50';
  
  const variantClasses = {
    primary: 'bg-neon-green text-bg-dark hover:bg-neon-green-dark shadow-glow hover:shadow-glow-strong',
    secondary: 'bg-bg-light-secondary dark:bg-bg-dark-tertiary text-neon-green border border-neon-green/50 hover:border-neon-green hover:shadow-glow',
    outline: 'border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-bg-dark dark:hover:text-bg-dark',
    ghost: 'text-neon-green hover:bg-neon-green/10',
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className} ${
    disabled ? 'opacity-50 cursor-not-allowed' : ''
  }`;
  
  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }
  
  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};




