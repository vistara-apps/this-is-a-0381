import React from 'react';
import { clsx } from 'clsx';

const Card = ({ children, className, variant = 'default', ...props }) => {
  const baseClasses = 'rounded-lg border transition-all duration-200';
  
  const variants = {
    default: 'bg-white/5 border-white/10 backdrop-blur-xl',
    elevated: 'bg-white/10 border-white/20 backdrop-blur-xl shadow-card'
  };

  return (
    <div 
      className={clsx(baseClasses, variants[variant], className)} 
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;