import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { CATALOGUE_PAGES, CHAPTERS, TOTAL_CATALOGUE_PAGES } from './data/catalogueData';
import { ProductHighlight } from './types';
import { HeaderBar } from './components/HeaderBar';
import { PageFlipBook } from './components/PageFlipBook';
import { BottomNavBar } from './components/BottomNavBar';
import { ThumbnailDrawer } from './components/ThumbnailDrawer';
import { TableOfContentsModal } from './components/TableOfContentsModal';
import { ZoomModal } from './components/ZoomModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { Footer } from './components/Footer';
import { soundManager } from './utils/audio';

export default function App() {
  // Page State (1 to 120) with URL hash/param initial detection
  const [currentPage, setCurrentPage] = useState<number>(() => {
    try {
      const hash = window.location.hash.replace('#page=', '');
      const parsed = parseInt(hash, 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= TOTAL_CATALOGUE_PAGES) {
        return parsed;
      }
    } catch {
      // safe fallback
    }
    return 1;
  });

  // Presentation & Audio State
  const [isAutoplay, setIsAutoplay] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Modals & Drawers State
  const [isThumbnailsOpen, setIsThumbnailsOpen] = useState<boolean>(false);
  const [isTOCOpen, setIsTOCOpen] = useState<boolean>(false);
  const [isZoomOpen, setIsZoomOpen] = useState<boolean>(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [selectedHighlight, setSelectedHighlight] = useState<ProductHighlight | null>(null);

  // Sync URL hash on page change for direct link sharing & refresh preservation
  useEffect(() => {
    try {
      window.history.replaceState(null, '', `#page=${currentPage}`);
    } catch {
      // safe
    }
  }, [currentPage]);

  // Sync Audio mute state
  const handleToggleMute = useCallback(() => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    soundManager.setMuted(newMuted);
  }, [isMuted]);

  // Fullscreen Toggle
  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Autoplay Presentation Loop (Steps 1 page at a time)
  useEffect(() => {
    if (!isAutoplay) return;

    const interval = setInterval(() => {
      setCurrentPage((prev) => {
        if (prev >= TOTAL_CATALOGUE_PAGES) {
          setIsAutoplay(false);
          return 1;
        }
        return prev + 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoplay]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setCurrentPage((prev) => Math.min(prev + 1, TOTAL_CATALOGUE_PAGES));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentPage((prev) => Math.max(prev - 1, 1));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentPage(1);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentPage(TOTAL_CATALOGUE_PAGES);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsAutoplay((prev) => !prev);
      } else if (e.key === 't' || e.key === 'T') {
        setIsThumbnailsOpen((prev) => !prev);
      } else if (e.key === 'i' || e.key === 'I') {
        setIsTOCOpen((prev) => !prev);
      } else if (e.key === 'z' || e.key === 'Z') {
        setIsZoomOpen((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        handleToggleFullscreen();
      } else if (e.key === '?' || e.key === '/') {
        setIsShortcutsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsThumbnailsOpen(false);
        setIsTOCOpen(false);
        setIsZoomOpen(false);
        setIsShortcutsOpen(false);
        setSelectedHighlight(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleToggleFullscreen]);

  // Current Chapter Info
  const currentChapter = useMemo(() => {
    return (
      CHAPTERS.find((c) => currentPage >= c.startPage && currentPage <= c.endPage) ||
      CHAPTERS[0]
    );
  }, [currentPage]);

  // Current Page Data for Zoom inspector
  const currentPageData = useMemo(() => {
    return CATALOGUE_PAGES[currentPage - 1] || CATALOGUE_PAGES[0];
  }, [currentPage]);

  return (
    <div
      id="akand-catalogue-app"
      className="h-screen w-screen overflow-hidden flex flex-col bg-[#F5F2ED] text-[#1A1A1A] font-sans antialiased select-none"
    >
      {/* 1. Header Bar (64px fixed) */}
      <HeaderBar
        currentChapterName={currentChapter.name}
        currentPage={currentPage}
        totalPages={TOTAL_CATALOGUE_PAGES}
      />

      {/* 2. Master Flipbook Viewport Container (Takes 100% remaining space, NO SCROLL) */}
      <main
        id="akand-flipbook-main-stage"
        className="flex-1 w-full min-h-0 relative flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5F2ED] via-[#ECE8E1] to-[#E2DBD1]"
      >
        <PageFlipBook
          pages={CATALOGUE_PAGES}
          currentPage={currentPage}
          onPageChange={(p) => setCurrentPage(p)}
          onSelectHighlight={(hl) => setSelectedHighlight(hl)}
        />
      </main>

      {/* 3. Bottom Navigation Bar */}
      <BottomNavBar
        currentPage={currentPage}
        totalPages={TOTAL_CATALOGUE_PAGES}
        onPageChange={(p) => setCurrentPage(p)}
        onToggleThumbnails={() => setIsThumbnailsOpen(true)}
        onToggleTOC={() => setIsTOCOpen(true)}
        onToggleZoom={() => setIsZoomOpen(true)}
        onToggleShortcuts={() => setIsShortcutsOpen(true)}
        isAutoplay={isAutoplay}
        onToggleAutoplay={() => setIsAutoplay((prev) => !prev)}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        currentChapterName={currentChapter.name}
      />

      {/* 4. Thin Footer Bar */}
      <Footer />

      {/* 5. Drawers & Modals */}
      <ThumbnailDrawer
        isOpen={isThumbnailsOpen}
        onClose={() => setIsThumbnailsOpen(false)}
        pages={CATALOGUE_PAGES}
        currentPage={currentPage}
        onSelectPage={(p) => setCurrentPage(p)}
      />

      <TableOfContentsModal
        isOpen={isTOCOpen}
        onClose={() => setIsTOCOpen(false)}
        onSelectPage={(p) => setCurrentPage(p)}
        currentPage={currentPage}
      />

      <ZoomModal
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        currentPageData={currentPageData}
      />

      <ProductDetailModal
        highlight={selectedHighlight}
        onClose={() => setSelectedHighlight(null)}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </div>
  );
}
