import React from 'react';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'glass';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  variant = 'default' 
}) => {
  const baseClasses = 'rounded-lg border border-border overflow-hidden';
  
  const variantClasses = {
    default: 'bg-surface shadow-card',
    elevated: 'bg-surfaceElevated shadow-elevated',
    glass: 'bg-surface/80 backdrop-blur-sm'
  };
  
  return (
    <div className={clsx(baseClasses, variantClasses[variant], className)}>
      {children}
    </div>
  );
};