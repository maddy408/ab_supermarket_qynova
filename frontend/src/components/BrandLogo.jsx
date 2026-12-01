// frontend/src/components/BrandLogo.jsx
import React from 'react';
import { cn } from '@/lib/utils';

const sizeClasses = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
  xl: 'w-16 h-16',
};

const BrandLogo = ({ size = 'md', className = '' }) => {
  return (
    <div
      className={cn(
        'rounded-2xl bg-[#FFF8ED] p-0.5 shadow-sm border border-[#D7A64D]/50 flex items-center justify-center overflow-hidden shrink-0',
        sizeClasses[size] || sizeClasses.md,
        className
      )}
    >
      <img
        src="/assets/images/ab-logo.webp"
        alt="AB Super Market Official Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export default BrandLogo;
