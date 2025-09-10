import React from 'react';
import { clsx } from 'clsx';

const Input = ({ 
  className, 
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <input
      type={type}
      className={clsx(baseClasses, className)}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      {...props}
    />
  );
};

export default Input;