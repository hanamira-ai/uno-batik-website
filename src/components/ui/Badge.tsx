import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'success';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'primary', className = '' }) => {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wider transition-colors';
  
  const variants = {
    primary: 'bg-[#1A1614] text-[#FBF6F1]',
    secondary: 'bg-[#E8B9B0] text-[#1A1614]',
    accent: 'bg-[#C9A96E] text-[#1A1614]',
    outline: 'border border-[#C9A96E] text-[#211D1B] bg-white/80',
    success: 'bg-[#25D366]/15 text-[#1a803e] border border-[#25D366]/30'
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
