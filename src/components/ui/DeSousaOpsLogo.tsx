import React from 'react';

interface DeSousaOpsLogoProps {
  variant?: 'dark' | 'light';
  subtitle?: string;
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

/**
 * Option 03 (Isometric FCL Cube) + Option 07 ("OPS" Pill) corporate brand lockup.
 */
export default function DeSousaOpsLogo({
  variant = 'dark',
  subtitle,
  size = 'md',
  showWordmark = true,
}: DeSousaOpsLogoProps) {
  const isDark = variant === 'dark';
  const boxSize = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10 sm:w-[42px] sm:h-[42px]';
  const titleSize =
    size === 'sm' ? 'text-base sm:text-lg' : 'text-base sm:text-lg lg:text-[19px]';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 select-none">
      <span
        className={`relative shrink-0 ${boxSize} flex items-center justify-center transition-transform duration-200 group-hover:scale-105`}
      >
        <svg
          role="img"
          aria-label="De Sousa Ops"
          viewBox="0 0 40 40"
          className="w-full h-full block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="20,3 37,12 20,21 3,12" fill={isDark ? '#38BDF8' : '#0066CC'} />
          <polygon points="3,12 20,21 20,37 3,28" fill={isDark ? '#1E293B' : '#040B14'} />
          <polygon points="37,12 37,28 20,37 20,21" fill={isDark ? '#0066CC' : '#1E293B'} />
          <line
            x1="25.5"
            y1="18.1"
            x2="25.5"
            y2="34.1"
            stroke={isDark ? '#FFFFFF' : '#38BDF8'}
            strokeWidth="1.45"
            strokeLinecap="round"
            opacity={isDark ? 0.85 : 1}
          />
          <line
            x1="31.2"
            y1="15.1"
            x2="31.2"
            y2="31.1"
            stroke={isDark ? '#FFFFFF' : '#38BDF8'}
            strokeWidth="1.45"
            strokeLinecap="round"
            opacity={isDark ? 0.85 : 1}
          />
        </svg>
      </span>

      {showWordmark && (
        <span className="flex flex-col text-left shrink-0">
          <span className="inline-flex items-center gap-1.5 leading-none">
            <span
              className={`${titleSize} font-black tracking-[0.04em] uppercase transition-colors ${
                isDark
                  ? 'text-white group-hover:text-sky-300'
                  : 'text-[#040B14] group-hover:text-[#0066CC]'
              }`}
            >
              DE SOUSA
            </span>
            <span
              className={`font-mono text-[10px] sm:text-[11px] font-extrabold tracking-widest px-1.5 py-0.5 rounded-[3px] uppercase leading-none ${
                isDark ? 'text-[#040B14] bg-[#38BDF8]' : 'text-white bg-[#0066CC]'
              }`}
            >
              OPS
            </span>
          </span>
          {subtitle && (
            <span
              className={`font-mono text-[9.5px] sm:text-[10px] font-bold tracking-[0.08em] uppercase whitespace-nowrap mt-1 ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
