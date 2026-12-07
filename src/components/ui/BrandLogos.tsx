import React from 'react';

interface BrandLogoProps {
  name: string;
  className?: string;
}

interface OfficialAsset {
  match: (norm: string) => boolean;
  src: string;
  /** Optically balanced height/size so square emblems and ultra-wide wordmarks look uniform */
  sizeClass: string;
}

const OFFICIAL_LOGO_ASSETS: OfficialAsset[] = [
  // Row 1: OEM Plants, Semiconductors & Aerospace
  { match: (n) => n.includes('ASML'), src: '/logos/asml.svg', sizeClass: 'h-7 sm:h-8 w-auto' },
  { match: (n) => n.includes('HQ') || n.includes('HQPACK'), src: '/logos/hqpack-dark.png', sizeClass: 'h-8 sm:h-9 w-auto' },
  { match: (n) => n.includes('SAMSUNG'), src: '/logos/samsung.svg', sizeClass: 'h-8 sm:h-9 w-auto' },
  { match: (n) => n.includes('ZEISS'), src: '/logos/zeiss.svg', sizeClass: 'h-11 sm:h-12 w-auto' },
  { match: (n) => n.includes('BOEING'), src: '/logos/boeing.svg', sizeClass: 'h-8 sm:h-9 w-auto' },
  { match: (n) => n.includes('AIRBUS'), src: '/logos/airbus.svg', sizeClass: 'h-6 sm:h-7 w-auto' },
  { match: (n) => n.includes('KYOCERA'), src: '/logos/kyocera.svg', sizeClass: 'h-7 sm:h-8 w-auto' },
  { match: (n) => n.includes('BOSCH'), src: '/logos/bosch.svg', sizeClass: 'h-7 sm:h-8 w-auto' },
  { match: (n) => n.includes('FRENCKEN'), src: '/logos/frencken-dark.png', sizeClass: 'h-9 sm:h-10 w-auto' },
  { match: (n) => n.includes('VDL'), src: '/logos/vdl-nedcar.svg', sizeClass: 'h-11 sm:h-12 w-auto' },
  { match: (n) => n.includes('BMW'), src: '/logos/bmw.svg', sizeClass: 'h-11 sm:h-12 w-auto' },
  { match: (n) => n.includes('MINI'), src: '/logos/mini.svg', sizeClass: 'h-9 sm:h-10 w-auto' },
  { match: (n) => n.includes('TÜV') || n.includes('TUV'), src: '/logos/tuv-nord.svg', sizeClass: 'h-6 sm:h-7 w-auto' },

  // Row 2: Maritime Carriers & FCL Terminals
  { match: (n) => n.includes('MAERSK'), src: '/logos/maersk.svg', sizeClass: 'h-7 sm:h-8 w-auto' },
  { match: (n) => n.includes('HAPAG') || n.includes('LLOYD'), src: '/logos/hapag-lloyd.svg', sizeClass: 'h-6 sm:h-7 w-auto' },
  { match: (n) => n.includes('MSC'), src: '/logos/msc.svg', sizeClass: 'h-10 sm:h-11 w-auto' },
  { match: (n) => n.includes('COSCO'), src: '/logos/cosco.svg', sizeClass: 'h-10 sm:h-11 w-auto' },
  { match: (n) => n.includes('CMA') || n.includes('CGM'), src: '/logos/cma-cgm.svg', sizeClass: 'h-12 sm:h-[52px] w-auto' },
  { match: (n) => n.includes('EVERGREEN'), src: '/logos/evergreen.svg', sizeClass: 'h-7 sm:h-8 w-auto' },
  { match: (n) => n.includes('KUEHNE') || n.includes('NAGEL'), src: '/logos/kuehne-nagel.svg', sizeClass: 'h-7 sm:h-8 w-auto' },
  { match: (n) => n.includes('APM') || n.includes('TERMINAL'), src: '/logos/apm-terminals.svg', sizeClass: 'h-5 sm:h-[22px] w-auto' },
];

export default function BrandLogo({ name, className }: BrandLogoProps) {
  const norm = name.toUpperCase().trim();

  const official = OFFICIAL_LOGO_ASSETS.find((entry) => entry.match(norm));
  if (official) {
    return (
      <img
        src={official.src}
        alt={name}
        loading="eager"
        decoding="async"
        className={`${className ?? official.sizeClass} select-none pointer-events-none object-contain`}
      />
    );
  }

  const fallbackClass = className ?? 'w-6 h-6';

  // Auxiliary badges used by interactive sub-pages
  if (norm.includes('NEWAYS')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 132 40" className={fallbackClass}>
        <path d="M8,28 L18,12 L28,28" stroke="#10b981" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="80" y="26" fontSize="17" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#10b981">
          NEWAYS
        </text>
      </svg>
    );
  }

  if (norm.includes('ZF')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 112 40" className={fallbackClass}>
        <circle cx="20" cy="20" r="14" fill="#0284c7" />
        <text x="20" y="25" fontSize="14" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          ZF
        </text>
        <text x="72" y="26" fontSize="16" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          GROUP
        </text>
      </svg>
    );
  }

  if (norm.includes('BROSE')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 110 40" className={fallbackClass}>
        <rect width="110" height="40" rx="8" fill="#e11d48" />
        <text x="55" y="26" fontSize="18" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          brose
        </text>
      </svg>
    );
  }

  if (norm === 'ONE' || norm.includes('NETWORK EXPRESS') || norm.includes('OCEAN NETWORK')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 110 40" className={fallbackClass}>
        <rect width="110" height="40" rx="8" fill="#e6007e" />
        <text x="55" y="27" fontSize="22" fontWeight="900" fontStyle="italic" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          ONE
        </text>
      </svg>
    );
  }

  if (norm.includes('QMS')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#047857" />
        <text x="60" y="26" fontSize="16" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          QMS
        </text>
      </svg>
    );
  }

  if (norm.includes('GOOGLE')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text x="60" y="26" fontSize="17" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#4285F4">
          Google
        </text>
      </svg>
    );
  }

  if (norm.includes('NEXT')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#000000" stroke="#334155" strokeWidth="1" />
        <text x="60" y="26" fontSize="16" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          Next.js
        </text>
      </svg>
    );
  }

  if (norm.includes('MAKE')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#6c47ff" />
        <text x="60" y="26" fontSize="17" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          make
        </text>
      </svg>
    );
  }

  if (norm.includes('ZAPIER')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#ff4a00" />
        <text x="60" y="26" fontSize="16" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          _zapier
        </text>
      </svg>
    );
  }

  if (norm.includes('ISAH')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="6" y="6" width="28" height="28" rx="4" fill="#0284c7" />
        <path d="M12,20 L28,20 M20,12 L20,28" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <text x="75" y="25" fontSize="14" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          ERP ISAH
        </text>
      </svg>
    );
  }

  if (norm.includes('PRE-STAGING') || norm.includes('PRECLEANROOM') || norm.includes('STAGING')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 130 40" className={fallbackClass}>
        <rect width="130" height="40" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="10" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="4" fill="#6ee7b7" />
        <text x="78" y="25" fontSize="12" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#a7f3d0">
          Pre-Staging
        </text>
      </svg>
    );
  }

  if (norm.includes('8D') || norm.includes('RCA')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="12" fill="#4338ca" />
        <text x="20" y="25" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          8D
        </text>
        <text x="70" y="25" fontSize="14" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#c7d2fe">
          RCA Hub
        </text>
      </svg>
    );
  }

  if (norm.includes('GAGE') || norm.includes('R&R')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#042f2e" stroke="#14b8a6" strokeWidth="1.5" />
        <path d="M12,24 L16,14 L24,14 L28,24 Z" fill="none" stroke="#2dd4bf" strokeWidth="2" />
        <circle cx="20" cy="18" r="2" fill="#ffffff" />
        <text x="72" y="25" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          Gage R&amp;R
        </text>
      </svg>
    );
  }

  if (norm.includes('SPC') || norm.includes('METROLOGY')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#0f172a" stroke="#0ea5e9" strokeWidth="1.5" />
        <path d="M10,26 Q18,26 20,14 Q22,26 30,26" fill="none" stroke="#38bdf8" strokeWidth="2" />
        <text x="72" y="25" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#e0f2fe">
          SPC Control
        </text>
      </svg>
    );
  }

  if (norm.includes('ASANA')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 120 40" className={fallbackClass}>
        <rect width="120" height="40" rx="8" fill="#1e1e2d" stroke="#f06a6a" strokeWidth="1.5" />
        <circle cx="20" cy="17" r="4.5" fill="#f06a6a" />
        <circle cx="13" cy="27" r="4.5" fill="#f06a6a" />
        <circle cx="27" cy="27" r="4.5" fill="#f06a6a" />
        <text x="70" y="25" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          Asana
        </text>
      </svg>
    );
  }

  if (norm.includes('JIRA')) {
    return (
      <svg role="img" aria-label={name} viewBox="0 0 110 40" className={fallbackClass}>
        <rect width="110" height="40" rx="8" fill="#0747a6" stroke="#2684ff" strokeWidth="1.5" />
        <path d="M12,20 L20,12 L20,28 Z M20,12 L28,20 L20,28 Z" fill="#ffffff" />
        <text x="68" y="25" fontSize="14" fontWeight="800" fontFamily="system-ui, sans-serif" textAnchor="middle" fill="#ffffff">
          Jira
        </text>
      </svg>
    );
  }

  return (
    <svg role="img" aria-label={name} viewBox="0 0 40 40" className={fallbackClass}>
      <rect width="40" height="40" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="5" fill="#38bdf8" />
      <path d="M20 8v5 M20 27v5 M8 20h5 M27 20h5" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
