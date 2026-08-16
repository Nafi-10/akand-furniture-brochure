import React, { useState, useRef } from 'react';
import { CataloguePageData } from '../types';
import { X, ZoomIn, ZoomOut, RotateCcw, Move } from 'lucide-react';
import { PageRenderer } from './PageRenderer';

interface ZoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPageData: CataloguePageData;
}

export const ZoomModal: React.FC<ZoomModalProps> = ({
  isOpen,
  onClose,
  currentPageData,
}) => {
  const [scale, setScale] = useState<number>(1.6);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  if (!isOpen) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // safe
    }
  };

  const handleZoomIn = () => setScale((prev) => Math.min(prev + 0.3, 3.0));
  const handleZoomOut = () => setScale((prev) => Math.max(prev - 0.3, 1.0));
  const handleReset = () => {
    setScale(1.6);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div
      id="zoom-inspector-modal"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-between p-4 select-none animate-in fade-in duration-150"
    >
      {/* Top Floating Control Bar */}
      <div className="w-full max-w-4xl flex items-center justify-between bg-[#4A3F35]/95 backdrop-blur-md border border-white/15 px-5 py-3 rounded-full text-white shadow-2xl z-20">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#E67E22] animate-pulse" />
          <span className="font-display text-sm font-bold text-white tracking-wide">
            High-Resolution Inspector · Page {currentPageData.pageNumber}
          </span>
          <span className="text-xs text-white/60 hidden sm:inline font-sans">
            ({currentPageData.title.split('—')[0]})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={scale <= 1.0}
            className="p-2 rounded-full hover:bg-white/10 disabled:opacity-40 transition-colors cursor-pointer border border-white/10"
            title="Zoom Out (-)"
          >
            <ZoomOut className="w-4 h-4 text-white/80" />
          </button>
          <span className="font-mono text-xs text-[#E67E22] font-bold min-w-[45px] text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={scale >= 3.0}
            className="p-2 rounded-full hover:bg-white/10 disabled:opacity-40 transition-colors cursor-pointer border border-white/10"
            title="Zoom In (+)"
          >
            <ZoomIn className="w-4 h-4 text-white/80" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 transition-colors cursor-pointer ml-1 border border-white/10"
            title="Reset Zoom & Pan"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="h-4 w-[1px] bg-white/20 mx-2" />
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/20"
            title="Close Inspector (Esc)"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Pannable Canvas Container */}
      <div
        className="relative flex-1 w-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="relative transition-transform duration-75 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] rounded-sm"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transformOrigin: 'center center',
          }}
        >
          <PageRenderer page={currentPageData} />
        </div>
      </div>

      {/* Bottom Hint */}
      <div className="flex items-center gap-2 text-xs text-white/80 bg-[#4A3F35]/90 px-5 py-2 rounded-full border border-white/15 mb-2 z-20 shadow-xl">
        <Move className="w-3.5 h-3.5 text-[#E67E22]" />
        <span>Click and drag anywhere to pan across joinery & architectural specifications</span>
      </div>
    </div>
  );
};
