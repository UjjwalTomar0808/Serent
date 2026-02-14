import React from 'react';
import { ArrowRight } from 'lucide-react';

interface IconBtnProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export const IconBtn: React.FC<IconBtnProps> = ({ className = '', variant = 'dark' }) => {
  const bgClass = variant === 'dark' ? 'bg-black text-white' : 'bg-white text-black';
  
  return (
    <button className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${bgClass} ${className}`}>
      <ArrowRight size={18} />
    </button>
  );
};