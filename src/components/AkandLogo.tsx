import React, { useState } from 'react';

interface AkandLogoProps {
  className?: string;
  isDark?: boolean;
  compact?: boolean;
}

export const AkandLogo: React.FC<AkandLogoProps> = ({
  className = '',
  isDark = false,
  compact = false,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      id="akand-brand-logo"
      className={`flex items-center gap-3 select-none ${className}`}
    >
      {!imageError ? (
        <img
          src="/image/LOGO.png"
          alt="AKAND Furniture"
          onError={() => setImageError(true)}
          className={`h-9 md:h-10 w-auto object-contain transition-all ${
            isDark ? 'brightness-125 contrast-110 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]' : ''
          }`}
          referrerPolicy="no-referrer"
        />
      ) : (
        /* Fallback if image fails to load */
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#D35400] rounded-lg flex items-center justify-center shadow-xs shrink-0">
            <span className="text-white font-bold text-xs tracking-wider">af</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span
              className={`text-base md:text-lg font-bold tracking-tight uppercase ${
                isDark ? 'text-white' : 'text-[#4A3F35]'
              }`}
            >
              AKAND
            </span>
            {!compact && (
              <span
                className={`text-[9px] md:text-[10px] uppercase tracking-[0.2em] -mt-0.5 font-semibold ${
                  isDark ? 'text-white/60' : 'text-[#4A3F35]/70'
                }`}
              >
                Furniture
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};


