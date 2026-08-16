import React, { useState, useEffect, useRef } from 'react';
import { CataloguePageData, CatalogueChapter } from '../types';
import { CHAPTERS, getPageImagePath } from '../data/catalogueData';
import { X, Search, Check, Layers } from 'lucide-react';

interface ThumbnailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pages: CataloguePageData[];
  currentPage: number;
  onSelectPage: (pageNumber: number) => void;
}

export const ThumbnailDrawer: React.FC<ThumbnailDrawerProps> = ({
  isOpen,
  onClose,
  pages,
  currentPage,
  onSelectPage,
}) => {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const activeThumbnailRef = useRef<HTMLButtonElement>(null);

  // Auto scroll to active thumbnail when opened
  useEffect(() => {
    if (isOpen && activeThumbnailRef.current) {
      setTimeout(() => {
        activeThumbnailRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'center',
        });
      }, 100);
    }
  }, [isOpen, currentPage]);

  if (!isOpen) return null;

  const filteredPages = pages.filter((page) => {
    // Filter by chapter
    if (selectedChapterId !== 'all') {
      const chapter = CHAPTERS.find((c) => c.id === selectedChapterId);
      if (chapter && (page.pageNumber < chapter.startPage || page.pageNumber > chapter.endPage)) {
        return false;
      }
    }
    // Filter by search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        page.title.toLowerCase().includes(q) ||
        page.collection.toLowerCase().includes(q) ||
        page.description.toLowerCase().includes(q) ||
        String(page.pageNumber).includes(q) ||
        (page.woodType && page.woodType.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div
      id="thumbnail-drawer-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end transition-opacity"
      onClick={onClose}
    >
      <div
        id="thumbnail-drawer-container"
        className="w-full max-h-[75vh] bg-[#FAF8F5] text-[#1A1A1A] rounded-t-2xl shadow-2xl border-t border-[#D1CEC8] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#D1CEC8] bg-[#F5F2ED]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#4A3F35] text-white flex items-center justify-center">
              <Layers className="w-4 h-4 text-[#E67E22]" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#4A3F35]">
                Catalogue Page Gallery
              </h3>
              <p className="text-xs text-[#4A3F35]/70">
                169 Master Pages · Click any thumbnail to jump instantly
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search input */}
            <div className="relative hidden sm:block">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#4A3F35]/50" />
              <input
                type="text"
                placeholder="Search collection or page..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-full bg-white border border-[#D1CEC8] text-xs text-[#1A1A1A] placeholder-[#4A3F35]/40 focus:outline-none focus:border-[#E67E22] w-56"
              />
            </div>

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-black/5 text-[#4A3F35] transition-colors cursor-pointer"
              aria-label="Close Gallery"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 px-6 py-2.5 bg-[#FAF8F5] border-b border-[#D1CEC8] overflow-x-auto custom-scrollbar shrink-0">
          <button
            type="button"
            onClick={() => setSelectedChapterId('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
              selectedChapterId === 'all'
                ? 'bg-[#4A3F35] text-white shadow-xs'
                : 'bg-white text-[#4A3F35] border border-[#D1CEC8] hover:bg-[#F5F2ED]'
            }`}
          >
            All Pages (169)
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelectedChapterId(ch.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                selectedChapterId === ch.id
                  ? 'bg-[#4A3F35] text-white shadow-xs'
                  : 'bg-white text-[#4A3F35] border border-[#D1CEC8] hover:bg-[#F5F2ED]'
              }`}
            >
              {ch.name}
            </button>
          ))}
        </div>

        {/* Thumbnail Grid Grid Container */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-1 max-h-[50vh] bg-[#F5F2ED]/30">
          {filteredPages.length === 0 ? (
            <div className="py-12 text-center text-[#4A3F35]/60">
              <p className="text-sm font-medium">No pages match your filter or search query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {filteredPages.map((page) => {
                const isActive = page.pageNumber === currentPage;
                return (
                  <button
                    key={page.pageNumber}
                    ref={isActive ? activeThumbnailRef : null}
                    type="button"
                    onClick={() => {
                      onSelectPage(page.pageNumber);
                      onClose();
                    }}
                    className={`group relative flex flex-col rounded-lg overflow-hidden border transition-all duration-150 text-left cursor-pointer ${
                      isActive
                        ? 'border-[#E67E22] ring-2 ring-[#E67E22]/40 shadow-lg scale-102 bg-white'
                        : 'border-[#D1CEC8] hover:border-[#4A3F35] hover:shadow-md bg-white'
                    }`}
                  >
                    {/* Thumbnail Image Container (1200:700 aspect ratio) */}
                    <div className="relative w-full aspect-[1200/700] bg-[#EAE7E2] overflow-hidden">
                      <img
                        src={page.imagePath}
                        alt={`Thumbnail Page ${page.pageNumber}`}
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />

                      {/* Active Indicator Badge */}
                      {isActive && (
                        <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#E67E22] text-white flex items-center justify-center shadow-md">
                          <Check className="w-3 h-3" />
                        </div>
                      )}

                      {/* Page Number Overlay Tag */}
                      <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 rounded bg-black/60 text-white font-mono text-[9px] font-bold">
                        P. {page.pageNumber}
                      </span>
                    </div>

                    {/* Meta Footer */}
                    <div className="p-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#E67E22] block truncate">
                        {page.collection}
                      </span>
                      <h4 className="font-display text-[11px] font-bold text-[#4A3F35] truncate">
                        {page.title.split('—')[0]}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
