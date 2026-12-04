import React from 'react';

export const GlareCard = ({ children, className = '' }) => {
  return (
    <div className="relative w-full h-full">
      <div className="h-full rounded-[20px] border-2 border-[#D7A64D]/65 overflow-hidden shadow-[0_14px_34px_rgba(11,26,74,0.22)]">
        <div className={`h-full w-full bg-gradient-to-br from-[#0B1A4A] via-[#122B6B] to-[#0E225C] ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default GlareCard;
