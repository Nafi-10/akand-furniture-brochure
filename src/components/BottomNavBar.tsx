import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Grid,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ZoomIn,
  List,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { getPageImagePath } from '../data/catalogueData';

interface BottomNavBarProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  onToggleThumbnails: () => void;
  onToggleTOC: () => void;
  onToggleZoom: () => void;
  onToggleShortcuts: () => void;
  isAutoplay: boolean;
  onToggleAutoplay: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  currentChapterName?: string;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  onToggleThumbnails,
  onToggleTOC,
  onToggleZoom,
  onToggleShortcuts,
  isAutoplay,
  onToggleAutoplay,
  isMuted,
  onToggleMute,
  isFullscreen,
  onToggleFullscreen,
  currentChapterName = 'Architectural Collection',
}) => {
  const [jumpInput, setJumpInput] = useState<string>(String(currentPage));
  const [isInputActive, setIsInputActive] = useState<boolean>(false);
  const [sliderHoverPage, setSliderHoverPage] = useState<number | null>(null);
  const [sliderHoverX, setSliderHoverX] = useState<number>(0);
  const sliderTrackRef = useRef<HTMLDivElement>(null);

  // Sync input with currentPage
  useEffect(() => {
    if (!isInputActive) {
      setJumpInput(String(currentPage));
    }
  }, [currentPage, isInputActive]);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseInt(jumpInput, 10);
    if (!isNaN(target) && target >= 1 && target <= totalPages) {
      onPageChange(target);
    } else {
      setJumpInput(String(currentPage));
    }
    setIsInputActive(false);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val)) {
      onPageChange(val);
    }
  };

  const handleSliderMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sliderTrackRef.current) return;
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const offsetX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = offsetX / rect.width;
    const targetP = Math.max(1, Math.min(Math.round(percent * totalPages), totalPages));
    setSliderHoverPage(targetP);
    setSliderHoverX(offsetX);
  };

  // Format display string e.g. "Page 24 of 169"
  const getPageDisplayString = () => {
    if (currentPage === 1) return 'Cover · Page 1 of 169';
    if (currentPage >= totalPages) return `Back Cover · Page ${totalPages} of ${totalPages}`;
    return `Page ${currentPage} of ${totalPages}`;
  };

  return (
    <footer
      id="akand-bottom-navigation-bar"
      className="relative z-40 w-full h-20 bg-[#4A3F35] text-white border-t border-black/20 flex items-center justify-between px-4 md:px-8 shadow-2xl shrink-0 select-none"
    >
      {/* ---------------------------------------------------- */}
      {/* LEFT SECTION: BRAND CONTROLS & DRAWER TOGGLES */}
      {/* ---------------------------------------------------- */}
      <div className="flex-1 flex items-center gap-2 md:gap-3 shrink-0">
        {/* Table of Contents / Collection Index */}
        <button
          type="button"
          onClick={onToggleTOC}
          className="h-10 px-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors text-xs font-bold uppercase tracking-wider border border-white/15 cursor-pointer flex items-center gap-2"
          title="Table of Contents (Index - I)"
          aria-label="Table of Contents"
        >
          <List className="w-4 h-4 text-[#E67E22]" />
          <span className="hidden sm:inline">Index</span>
        </button>

        {/* Thumbnail Gallery Drawer Toggle */}
        <button
          type="button"
          onClick={onToggleThumbnails}
          className="h-10 px-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors text-xs font-bold uppercase tracking-wider border border-white/15 cursor-pointer flex items-center gap-2"
          title="Thumbnail Grid (T)"
          aria-label="Thumbnail Grid"
        >
          <Grid className="w-4 h-4 text-[#E67E22]" />
          <span className="hidden sm:inline">Pages</span>
        </button>

        {/* Jump to First Page Button */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage <= 1}
          className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors border border-white/20 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          title="First Page (Home)"
          aria-label="First Page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        {/* Previous Button (Pill) */}
        <button
          type="button"
          onClick={() => {
            onPageChange(Math.max(1, currentPage - 1));
          }}
          disabled={currentPage <= 1}
          className="px-4 md:px-5 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center gap-2 transition-colors border border-white/10 disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-white"
          title="Previous Page (Left Arrow)"
          aria-label="Previous Page"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-wider hidden xs:inline">
            Prev
          </span>
        </button>
      </div>

      {/* ---------------------------------------------------- */}
      {/* CENTER SECTION: PAGE OVERVIEW, INPUT & SCRUBBER */}
      {/* ---------------------------------------------------- */}
      <div className="flex flex-col items-center gap-1.5 px-2">
        <div className="flex items-center gap-3 md:gap-6">
          <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold hidden md:inline">
            Overview
          </span>

          <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={isInputActive ? jumpInput : String(currentPage).padStart(3, '0')}
              onFocus={() => setIsInputActive(true)}
              onBlur={() => setIsInputActive(false)}
              onChange={(e) => setJumpInput(e.target.value)}
              className="w-12 h-8 bg-black/20 border border-white/20 rounded text-center text-xs font-mono text-[#E67E22] focus:bg-black/40 focus:border-[#E67E22] focus:outline-none"
              aria-label="Direct Page Number"
            />
            <span className="text-xs opacity-40 font-mono">/</span>
            <span className="text-xs opacity-60 font-mono">{totalPages}</span>
          </form>

          <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold hidden md:inline">
            Controls
          </span>
        </div>

        {/* Minimal Sophisticated Scrubber Track */}
        <div
          ref={sliderTrackRef}
          onMouseMove={handleSliderMouseMove}
          onMouseLeave={() => setSliderHoverPage(null)}
          className="relative w-40 sm:w-56 md:w-64 h-3 flex items-center group cursor-pointer"
        >
          <div className="w-full h-[3px] bg-white/15 rounded-full relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-[#E67E22] transition-all duration-75"
              style={{ width: `${(currentPage / totalPages) * 100}%` }}
            />
          </div>

          <input
            type="range"
            min={1}
            max={totalPages}
            value={currentPage}
            onChange={handleSliderChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            aria-label="Page Scrubber"
          />

          {/* Hover Preview Tooltip Card */}
          {sliderHoverPage !== null && (
            <div
              className="absolute -top-24 -translate-x-1/2 p-1.5 rounded-lg bg-[#241F1B] border border-[#52473E] shadow-2xl text-center pointer-events-none z-50 flex flex-col items-center"
              style={{ left: `${sliderHoverX}px` }}
            >
              <div className="w-20 h-12 rounded bg-[#3D352E] overflow-hidden mb-1 border border-[#443B33] flex items-center justify-center">
                <img
                  src={getPageImagePath(sliderHoverPage)}
                  alt={`Preview page ${sliderHoverPage}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[10px] font-mono text-[#E67E22] font-semibold whitespace-nowrap">
                Page {sliderHoverPage} / {totalPages}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* RIGHT SECTION: NEXT PAGE & UTILITY ICONS */}
      {/* ---------------------------------------------------- */}
      <div className="flex-1 flex items-center justify-end gap-2 md:gap-3 shrink-0">
        {/* Next Page Primary Action Button */}
        <button
          type="button"
          onClick={() => {
            onPageChange(Math.min(totalPages, currentPage + 1));
          }}
          disabled={currentPage >= totalPages}
          className="px-4 md:px-5 h-10 rounded-full bg-[#E67E22] hover:brightness-110 flex items-center gap-2 transition-all shadow-lg shadow-orange-950/20 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          title="Next Page (Right Arrow)"
          aria-label="Next Page"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-white">
            Next Page
          </span>
          <ChevronRight className="w-4 h-4 text-white" />
        </button>

        {/* Jump to Last Page Button */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage >= totalPages}
          className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors border border-white/20 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
          title="Last Page (End)"
          aria-label="Last Page"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>

        <div className="hidden lg:block w-px h-8 bg-white/10 mx-1" />

        {/* Zoom Mode Toggle */}
        <button
          type="button"
          onClick={onToggleZoom}
          className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors border border-white/20 text-white/70 hover:text-white cursor-pointer hidden md:flex"
          title="Zoom & Pan Inspector (Z)"
          aria-label="Zoom Mode"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        {/* Autoplay Presentation Toggle */}
        <button
          type="button"
          onClick={onToggleAutoplay}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors border ${
            isAutoplay
              ? 'bg-[#E67E22] text-white border-[#E67E22]'
              : 'border-white/20 hover:bg-white/10 text-white/70 hover:text-white'
          } cursor-pointer hidden md:flex`}
          title={isAutoplay ? 'Pause Auto-Flip Presentation' : 'Start Auto-Flip Presentation (Space)'}
          aria-label="Autoplay Presentation"
        >
          {isAutoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={onToggleMute}
          className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors border border-white/20 text-white/70 hover:text-white cursor-pointer hidden sm:flex"
          title={isMuted ? 'Unmute Realistic Page Sounds' : 'Mute Page Turn Sounds'}
          aria-label="Toggle Audio"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-white/40" /> : <Volume2 className="w-4 h-4 text-[#E67E22]" />}
        </button>

        {/* Fullscreen Toggle */}
        <button
          type="button"
          onClick={onToggleFullscreen}
          className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors border border-white/20 text-white/70 hover:text-white cursor-pointer"
          title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen (F)'}
          aria-label="Toggle Fullscreen"
        >
          {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
        </button>

        {/* Keyboard Shortcuts Guide */}
        <button
          type="button"
          onClick={onToggleShortcuts}
          className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors border border-white/20 text-white/50 hover:text-white cursor-pointer hidden xl:flex"
          title="Keyboard Shortcuts (?)"
          aria-label="Keyboard Shortcuts"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
};
