import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export default function Logo({ size = 'md', showText = true }: LogoProps) {
  // Size calculations
  const sizes = {
    sm: { icon: 32, textTitle: 'text-lg', textSub: 'text-[9px]' },
    md: { icon: 48, textTitle: 'text-2xl', textSub: 'text-[11px]' },
    lg: { icon: 96, textTitle: 'text-4xl', textSub: 'text-sm' },
    xl: { icon: 180, textTitle: 'text-6xl', textSub: 'text-lg' }
  };

  const current = sizes[size];

  return (
    <div className="flex items-center gap-3 select-none">
      {/* SVG Icon Representation */}
      <svg
        width={current.icon}
        height={current.icon}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="filter drop-shadow-[0_0_12px_rgba(0,240,255,0.4)] hover:scale-105 transition-transform duration-300"
      >
        <defs>
          {/* Blue-Cyan Gradient */}
          <linearGradient id="blueCyanGrad" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" />
            <stop offset="50%" stopColor="#0088ff" />
            <stop offset="100%" stopColor="#0044cc" />
          </linearGradient>
          {/* Yellow-Orange Gradient for Lightning Bolt */}
          <linearGradient id="yellowOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffea00" />
            <stop offset="60%" stopColor="#ff9d00" />
            <stop offset="100%" stopColor="#ff5500" />
          </linearGradient>
          {/* Outer Ring Glow */}
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#0044cc" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ff9d00" stopOpacity="0.8" />
          </linearGradient>
          {/* Dark BG Shadow */}
          <radialGradient id="darkBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#121216" />
            <stop offset="100%" stopColor="#09090b" />
          </radialGradient>
        </defs>

        {/* Circular Outer Ring (Neon Orbit) */}
        <circle
          cx="100"
          cy="100"
          r="82"
          stroke="url(#ringGrad)"
          strokeWidth="6"
          strokeDasharray="400 100"
          className="animate-[spin_12s_linear_infinite]"
          transform="rotate(-45 100 100)"
        />

        {/* Pixel Art Cyber Blocks - Top Right */}
        <rect x="135" y="45" width="14" height="14" fill="#00f0ff" rx="2" />
        <rect x="155" y="45" width="14" height="14" fill="#0088ff" rx="2" />
        <rect x="155" y="65" width="14" height="14" fill="#ffea00" rx="2" />
        <rect x="135" y="65" width="10" height="10" fill="#ff9d00" rx="2" opacity="0.7" />

        {/* The Stylized Cyber "R" */}
        <path
          d="M 50 145 
             L 50 55 
             C 50 55, 120 40, 140 60 
             C 160 80, 145 110, 110 115 
             C 110 115, 130 115, 145 130 
             C 152 137, 155 145, 155 145
             L 125 145
             C 125 145, 120 132, 110 125
             C 100 118, 85 118, 85 118
             L 85 145
             Z"
          fill="url(#blueCyanGrad)"
          stroke="#000000"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Dynamic inner cut for "R" loop */}
        <path
          d="M 85 68
             L 115 68
             C 125 68, 128 78, 122 84
             C 116 90, 108 90, 100 90
             L 85 90
             Z"
          fill="#121216"
        />

        {/* Cyber Wings slash on the "R" back-bar */}
        <path d="M 45 68 L 65 78 L 45 88 Z" fill="#09090b" opacity="0.5" />
        <path d="M 45 100 L 65 110 L 45 120 Z" fill="#09090b" opacity="0.5" />

        {/* The Golden Lightning Bolt cutting through */}
        <path
          d="M 148 95
             L 105 150
             L 125 150
             L 98 190
             L 165 118
             L 140 118
             Z"
          fill="url(#yellowOrangeGrad)"
          stroke="#121216"
          strokeWidth="3.5"
          strokeLinejoin="round"
          className="filter drop-shadow-[0_0_8px_rgba(255,157,0,0.6)]"
        />
      </svg>

      {/* Brand Text Branding */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1 font-display font-black tracking-wider leading-none">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-blue-500 uppercase italic">
              Reymo
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-red-500 uppercase italic">
              Store
            </span>
          </div>
          <div className="flex items-center gap-1 font-sans font-extrabold text-[9px] uppercase tracking-[0.25em] text-zinc-400">
            <span>One-Stop Gaming</span>
          </div>
        </div>
      )}
    </div>
  );
}
