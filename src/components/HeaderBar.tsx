import React, { useState } from 'react';
import { AkandLogo } from './AkandLogo';
import { PhoneCall, Share2, Check } from 'lucide-react';

interface HeaderBarProps {
  currentChapterName?: string;
  currentPage: number;
  totalPages: number;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  currentChapterName = 'Master Collection 2026/2027',
  currentPage,
  totalPages,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header
      id="akand-header-bar"
      className="relative z-30 w-full h-16 bg-white/60 backdrop-blur-md border-b border-[#D1CEC8] flex items-center justify-between px-4 md:px-10 shrink-0 select-none shadow-xs text-[#1A1A1A]"
    >
      {/* Brand Logo & Collection Title */}
      <div className="flex items-center gap-4 md:gap-6">
        <AkandLogo compact={false} />
        <div className="hidden sm:flex items-center gap-3 pl-4 md:pl-6 border-l border-[#D1CEC8]">
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#4A3F35]">
            {currentChapterName}
          </span>
        </div>
      </div>

      {/* Center / Right Section with Live View indicator & Actions */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Live View Pulse Status */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A3F35]/5 border border-[#4A3F35]/10">
          <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse" />
          <span className="text-[11px] font-medium opacity-80 uppercase tracking-wider text-[#4A3F35]">
            Live View
          </span>
        </div>

        <div className="hidden sm:block h-6 w-[1px] bg-[#D1CEC8]" />

        {/* Share Link */}
        <button
          type="button"
          onClick={handleShare}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F5F2ED] text-[#4A3F35] transition-colors text-xs font-semibold uppercase tracking-wider border border-[#D1CEC8] cursor-pointer shadow-xs"
          title="Copy Link to Catalogue"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700">Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-[#E67E22]" />
              <span className="hidden md:inline">Share</span>
            </>
          )}
        </button>

        {/* Bespoke Atelier Inquiry */}
        <a
          href="mailto:concierge@akandfurniture.com?subject=Akand%20Furniture%20Catalogue%20Inquiry"
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#4A3F35] hover:bg-[#382F27] text-white transition-colors text-xs font-semibold uppercase tracking-wider border border-[#4A3F35] shadow-xs cursor-pointer"
          title="Contact Akand Atelier Concierge"
        >
          <PhoneCall className="w-3.5 h-3.5 text-[#E67E22]" />
          <span className="hidden sm:inline">Concierge</span>
        </a>
      </div>
    </header>
  );
};

