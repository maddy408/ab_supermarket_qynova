import React, { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange' | 'gold' | 'wine';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean;
  variant?: 'white' | 'cream' | 'burgundy';
}

const glowColorMap = {
  blue: { base: 220, spread: 120 },
  purple: { base: 280, spread: 120 },
  green: { base: 42, spread: 14 },  // Mapped to Luminous Metallic Gold (#E6A832 / #FCE694)
  red: { base: 342, spread: 15 },   // Wine Red (#0E225C)
  orange: { base: 342, spread: 20 },// Wine Red / Burgundy glow
  gold: { base: 42, spread: 14 },
  wine: { base: 342, spread: 18 },
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96',
};

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor = 'gold',
  size = 'md',
  width,
  height,
  customSize = false,
  variant = 'white',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncPointer = (e: PointerEvent) => {
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      el.style.setProperty('--x', x.toFixed(2));
      el.style.setProperty('--xp', Math.max(0, Math.min(1, e.clientX / window.innerWidth)).toFixed(2));
      el.style.setProperty('--y', y.toFixed(2));
      el.style.setProperty('--yp', Math.max(0, Math.min(1, e.clientY / window.innerHeight)).toFixed(2));
    };

    document.addEventListener('pointermove', syncPointer, { passive: true });
    return () => document.removeEventListener('pointermove', syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor] || glowColorMap.gold;
  const bg = variant === 'burgundy' ? '#0B1A4A' : variant === 'cream' ? '#FFF8ED' : '#FFFFFF';

  const getSizeClasses = () => {
    if (customSize) return '';
    return sizeMap[size];
  };

  const getInlineStyles = (): React.CSSProperties & Record<string, string | number> => {
    const baseStyles: React.CSSProperties & Record<string, string | number> = {
      '--base': base,
      '--spread': spread,
      '--radius': '24',
      '--border': '1.5',
      '--backdrop': bg,
      '--backup-border': 'rgba(230, 168, 50, 0.45)',
      '--size': '260',
      '--border-size': 'calc(var(--border, 1.5) * 1px)',
      '--spotlight-size': 'calc(var(--size, 260) * 1px)',
      '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
      backgroundColor: bg,
      border: 'var(--border-size) solid var(--backup-border)',
      position: 'relative',
    };

    if (width !== undefined) {
      baseStyles.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === 'number' ? `${height}px` : height;
    }

    return baseStyles;
  };

  return (
    <div
      ref={cardRef}
      data-glow
      style={getInlineStyles()}
      className={cn(
        getSizeClasses(),
        !customSize && 'aspect-[3/4]',
        'rounded-2xl sm:rounded-3xl relative shadow-[0_8px_24px_-10px_rgba(11,26,74,0.16)] hover:shadow-[0_14px_32px_-8px_rgba(11,26,74,0.24)] transition-shadow duration-300',
        className
      )}
    >
      <div
        aria-hidden="true"
        data-glow-surface
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-0"
      />
      <div className="relative z-10 h-full w-full flex flex-col">
        {children}
      </div>
    </div>
  );
};

export { GlowCard };
