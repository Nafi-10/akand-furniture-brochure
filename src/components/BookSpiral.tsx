import React from 'react';

interface BookSpiralProps {
  loops?: number;
  className?: string;
  isDark?: boolean;
}

export const BookSpiral: React.FC<BookSpiralProps> = ({
  loops = 20,
  className = '',
  isDark = false,
}) => {
  const height = 700;
  const loopSpacing = height / (loops + 1);

  return (
    <div
      id="book-spiral-spine"
      className={`absolute top-0 bottom-0 left-0 w-14 z-30 pointer-events-none select-none ${className}`}
      style={{ left: '-12px' }}
      aria-hidden="true"
    >
      {/* 1. Deep Spine Margin Shadow onto the Paper */}
      <div className="absolute top-0 bottom-0 left-3 w-16 bg-gradient-to-r from-black/40 via-black/15 to-transparent pointer-events-none" />

      {/* 2. Paper Perforation / Crease Line */}
      <div className="absolute top-0 bottom-0 left-[42px] w-[1px] bg-gradient-to-b from-transparent via-black/20 to-transparent pointer-events-none" />

      <svg
        className="w-16 h-full overflow-visible"
        viewBox={`0 0 64 ${height}`}
        preserveAspectRatio="none"
      >
        <defs>
          {/* Metallic Chrome / Silver Gradient for the Rings */}
          <linearGradient id="metalRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="75%" stopColor="#475569" />
            <stop offset="90%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#F8FAFC" />
          </linearGradient>

          {/* Dark Wire Underlayer */}
          <linearGradient id="metalWireBack" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>

          {/* Hole Inset Shadow */}
          <linearGradient id="holeDepthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#090807" />
            <stop offset="70%" stopColor="#181512" />
            <stop offset="100%" stopColor="#2A241F" />
          </linearGradient>

          {/* Filter for Drop Shadows */}
          <filter id="spiralDropShadow" x="-30%" y="-30%" width="180%" height="180%">
            <feDropShadow dx="2" dy="2.5" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.45" />
          </filter>

          <filter id="holeInsetShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="1" stdDeviation="1" floodColor="#000000" floodOpacity="0.9" />
          </filter>
        </defs>

        {Array.from({ length: loops }).map((_, i) => {
          const cy = (i + 1) * loopSpacing;
          const holeX = 38;
          const holeW = 6;
          const holeH = 14;

          return (
            <g key={i}>
              {/* --- A. Punched Rectangular Hole in Paper --- */}
              <rect
                x={holeX - holeW / 2}
                y={cy - holeH / 2}
                width={holeW}
                height={holeH}
                rx={2.5}
                ry={2.5}
                fill="url(#holeDepthGrad)"
                stroke="#000000"
                strokeWidth="0.75"
                filter="url(#holeInsetShadow)"
              />
              {/* Paper Hole Edge Highlight */}
              <rect
                x={holeX - holeW / 2 + 0.5}
                y={cy + holeH / 2 - 1}
                width={holeW - 1}
                height={1}
                fill="rgba(255,255,255,0.3)"
                rx={0.5}
              />

              {/* --- B. Wire Shadow Cast on Paper Surface --- */}
              <path
                d={`M 14 ${cy + 6} C 26 ${cy + 8}, 36 ${cy + 5}, ${holeX} ${cy + 3}`}
                stroke="rgba(0,0,0,0.35)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />

              {/* --- C. Back Half of Wire Loop (Passing behind the book edge) --- */}
              <path
                d={`M ${holeX - 2} ${cy - 4} C 24 ${cy - 8}, 10 ${cy - 6}, 6 ${cy - 2}`}
                stroke="url(#metalWireBack)"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* --- D. Front Main Metallic Wire Spiral Ring (Looping over spine) --- */}
              <path
                d={`M 6 ${cy - 2} C 2 ${cy + 3}, 10 ${cy + 9}, 24 ${cy + 7} C 32 ${cy + 6}, ${holeX - 1} ${cy + 4}, ${holeX + 1} ${cy + 1}`}
                stroke="url(#metalRingGrad)"
                strokeWidth="3.8"
                strokeLinecap="round"
                fill="none"
                filter="url(#spiralDropShadow)"
              />

              {/* --- E. Specular Highlight on Apex of the Wire --- */}
              <path
                d={`M 8 ${cy + 1} C 12 ${cy + 6}, 20 ${cy + 7}, 28 ${cy + 6}`}
                stroke="#FFFFFF"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeOpacity="0.85"
                fill="none"
              />

              {/* --- F. Tiny Glint Spark on Ring Curve --- */}
              <circle
                cx={12}
                cy={cy + 3.5}
                r={1.2}
                fill="#FFFFFF"
                opacity="0.9"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
