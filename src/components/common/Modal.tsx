import React, { useEffect } from 'react';
import { ModalProps } from '../../types/common';
import { X } from 'lucide-react';

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-bg-light-secondary dark:bg-bg-dark-secondary border border-border-light dark:border-neon-green/30 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-glow-strong animate-slide-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-text-light-secondary dark:text-gray-400 hover:text-neon-green transition-colors z-10"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>
        
        {/* Content */}
        <div className="p-6 md:p-8">
          {children}
        </div>
      </div>
    </div>
  );
};




