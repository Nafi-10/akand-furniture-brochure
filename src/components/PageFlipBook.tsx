import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CataloguePageData, ProductHighlight } from '../types';
import { PageRenderer } from './PageRenderer';
import { BookSpiral } from './BookSpiral';
import { soundManager } from '../utils/audio';
import { ChevronLeft, ChevronRight, CornerDownRight, CornerDownLeft } from 'lucide-react';

interface PageFlipBookProps {
  pages: CataloguePageData[];
  currentPage: number; // 1 to 120
  onPageChange: (newPage: number) => void;
  onSelectHighlight?: (highlight: ProductHighlight) => void;
}

export const PageFlipBook: React.FC<PageFlipBookProps> = ({
  pages,
  currentPage,
  onPageChange,
  onSelectHighlight,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(1);

  // Displayed base page vs Animated Leaf Page
  const [displayedPage, setDisplayedPage] = useState<number>(currentPage);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [flipAngle, setFlipAngle] = useState<number>(0); // 0 to -180 for next; -180 to 0 for prev
  const [flipPageFrom, setFlipPageFrom] = useState<number>(currentPage);
  const [flipPageTo, setFlipPageTo] = useState<number>(currentPage);

  // Manual Drag-to-Curl State
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragSide, setDragSide] = useState<'left' | 'right' | null>(null);
  const dragStartXRef = useRef<number>(0);
  const dragCurrentXRef = useRef<number>(0);
  const dragTimestampRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  const PAGE_WIDTH = 1200;
  const PAGE_HEIGHT = 700;
  const totalPages = pages.length;

  // Fit-to-screen Auto-Scaling (Strictly no scrollbars on any viewport)
  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      const targetWidth = PAGE_WIDTH;
      const targetHeight = PAGE_HEIGHT;

      const scaleX = (clientWidth - 48) / targetWidth;
      const scaleY = (clientHeight - 36) / targetHeight;
      const calculatedScale = Math.min(scaleX, scaleY, 1.25);
      setScale(Math.max(calculatedScale, 0.25));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // -------------------------------------------------------------
  // Core 3D Flip Engine: Animate whenever currentPage prop updates
  // -------------------------------------------------------------
  useEffect(() => {
    if (currentPage === displayedPage) return;

    // Cancel any active animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    const direction: 'next' | 'prev' = currentPage > displayedPage ? 'next' : 'prev';
    const fromPage = displayedPage;
    const toPage = currentPage;

    setIsFlipping(true);
    setFlipDirection(direction);
    setFlipPageFrom(fromPage);
    setFlipPageTo(toPage);
    soundManager.playPageTurn(direction);

    const isJump = Math.abs(toPage - fromPage) > 1;
    const duration = isJump ? 420 : 480; // ms
    const startTime = performance.now();

    if (direction === 'next') {
      // Leaf starts at 0deg (over base) and turns left to -180deg
      const startAngle = 0;
      const targetAngle = -180;

      const animateNext = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        // Realistic cubic-bezier easing with paper momentum
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const currentAngle = startAngle + (targetAngle - startAngle) * ease;
        setFlipAngle(currentAngle);

        if (t < 1) {
          animationFrameRef.current = requestAnimationFrame(animateNext);
        } else {
          setIsFlipping(false);
          setFlipDirection(null);
          setFlipAngle(0);
          setDisplayedPage(toPage);
        }
      };
      animationFrameRef.current = requestAnimationFrame(animateNext);
    } else {
      // Leaf starts at -180deg (left folded) and turns right onto the page to 0deg
      const startAngle = -180;
      const targetAngle = 0;

      const animatePrev = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const currentAngle = startAngle + (targetAngle - startAngle) * ease;
        setFlipAngle(currentAngle);

        if (t < 1) {
          animationFrameRef.current = requestAnimationFrame(animatePrev);
        } else {
          setIsFlipping(false);
          setFlipDirection(null);
          setFlipAngle(0);
          setDisplayedPage(toPage);
        }
      };
      animationFrameRef.current = requestAnimationFrame(animatePrev);
    }

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [currentPage, displayedPage]);

  // Direct trigger helpers for on-stage button clicks
  const handleNextPage = useCallback(() => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  }, [currentPage, totalPages, onPageChange]);

  const handlePrevPage = useCallback(() => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  }, [currentPage, onPageChange]);

  // Pointer / Touch / Mouse Drag handlers for interactive real-time curl
  const handlePointerDown = (e: React.PointerEvent, side: 'left' | 'right') => {
    if (isFlipping) return;
    if (side === 'right' && currentPage >= totalPages) return;
    if (side === 'left' && currentPage <= 1) return;

    setIsDragging(true);
    setDragSide(side);
    dragStartXRef.current = e.clientX;
    dragCurrentXRef.current = e.clientX;
    dragTimestampRef.current = performance.now();
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // safe
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragSide) return;
    dragCurrentXRef.current = e.clientX;
    const deltaX = e.clientX - dragStartXRef.current;
    const dragWidth = PAGE_WIDTH * scale * 0.75;

    if (dragSide === 'right') {
      const progress = Math.max(Math.min(-deltaX / dragWidth, 1), 0);
      setIsFlipping(true);
      setFlipDirection('next');
      setFlipPageFrom(currentPage);
      setFlipPageTo(currentPage + 1);
      setFlipAngle(-progress * 180);
    } else if (dragSide === 'left') {
      const progress = Math.max(Math.min(deltaX / dragWidth, 1), 0);
      setIsFlipping(true);
      setFlipDirection('prev');
      setFlipPageFrom(currentPage);
      setFlipPageTo(currentPage - 1);
      setFlipAngle(-180 + progress * 180);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !dragSide) return;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // safe
    }

    const deltaX = dragCurrentXRef.current - dragStartXRef.current;
    const deltaTime = Math.max(performance.now() - dragTimestampRef.current, 1);
    const velocity = Math.abs(deltaX) / deltaTime;
    const dragWidth = PAGE_WIDTH * scale * 0.75;
    const progress = Math.abs(deltaX) / dragWidth;
    const shouldComplete = progress > 0.2 || velocity > 0.3;

    if (dragSide === 'right') {
      if (shouldComplete && deltaX < -30) {
        // Complete next flip
        soundManager.playPageTurn('next');
        const startAngle = flipAngle;
        const targetAngle = -180;
        const duration = 240;
        const startTime = performance.now();

        const finishAnim = (now: number) => {
          const t = Math.min((now - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          setFlipAngle(startAngle + (targetAngle - startAngle) * ease);
          if (t < 1) {
            requestAnimationFrame(finishAnim);
          } else {
            setIsFlipping(false);
            setFlipDirection(null);
            setFlipAngle(0);
            setDragSide(null);
            onPageChange(Math.min(currentPage + 1, totalPages));
          }
        };
        requestAnimationFrame(finishAnim);
      } else {
        // Snap back to 0
        const startAngle = flipAngle;
        const duration = 180;
        const startTime = performance.now();
        const snapAnim = (now: number) => {
          const t = Math.min((now - startTime) / duration, 1);
          setFlipAngle(startAngle * (1 - t));
          if (t < 1) {
            requestAnimationFrame(snapAnim);
          } else {
            setIsFlipping(false);
            setFlipDirection(null);
            setFlipAngle(0);
            setDragSide(null);
          }
        };
        requestAnimationFrame(snapAnim);
      }
    } else if (dragSide === 'left') {
      if (shouldComplete && deltaX > 30) {
        // Complete prev flip
        soundManager.playPageTurn('prev');
        const startAngle = flipAngle;
        const targetAngle = 0;
        const duration = 240;
        const startTime = performance.now();

        const finishAnim = (now: number) => {
          const t = Math.min((now - startTime) / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          setFlipAngle(startAngle + (targetAngle - startAngle) * ease);
          if (t < 1) {
            requestAnimationFrame(finishAnim);
          } else {
            setIsFlipping(false);
            setFlipDirection(null);
            setFlipAngle(0);
            setDragSide(null);
            onPageChange(Math.max(currentPage - 1, 1));
          }
        };
        requestAnimationFrame(finishAnim);
      } else {
        // Snap back to -180
        const startAngle = flipAngle;
        const targetAngle = -180;
        const duration = 180;
        const startTime = performance.now();
        const snapAnim = (now: number) => {
          const t = Math.min((now - startTime) / duration, 1);
          setFlipAngle(startAngle + (targetAngle - startAngle) * t);
          if (t < 1) {
            requestAnimationFrame(snapAnim);
          } else {
            setIsFlipping(false);
            setFlipDirection(null);
            setFlipAngle(0);
            setDragSide(null);
          }
        };
        requestAnimationFrame(snapAnim);
      }
    }
  };

  // Resolved Page Data references
  const currentBasePageData = pages[displayedPage - 1] || pages[0];
  const targetPageData = pages[(flipDirection === 'next' ? flipPageTo : flipPageTo) - 1] || currentBasePageData;
  const flippingFromPageData = pages[flipPageFrom - 1] || currentBasePageData;
  const flippingToPageData = pages[flipPageTo - 1] || currentBasePageData;

  // Active page to decide spiral dark/light mode
  const activePageNumber = isFlipping ? flipPageTo : displayedPage;
  const isDarkPage = activePageNumber === 1 || activePageNumber === totalPages;

  return (
    <div
      ref={containerRef}
      id="flipbook-viewport-container"
      className="relative w-full h-full flex items-center justify-center overflow-hidden select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* 3D Scene Wrapper with Perspective & Scaled Dimensions */}
      <div
        className="relative perspective-3d transition-transform duration-75"
        style={{
          width: `${PAGE_WIDTH}px`,
          height: `${PAGE_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Book Outer Spine Base Ambient Shadow */}
        <div className="absolute -inset-8 rounded-2xl bg-[#3D352E]/30 filter blur-3xl pointer-events-none -z-10" />

        {/* ============================================================ */}
        {/* REALISTIC SPIRAL CATALOGUE STAGE (1200x700) */}
        {/* ============================================================ */}
        <div
          id="akand-spiral-page-viewer"
          className="relative w-[1200px] h-[700px] preserve-3d book-shadow rounded-sm bg-[#FAF8F5] overflow-visible"
        >
          {/* ---------------------------------------------------------- */}
          {/* 1. Base Underneath Page on the Stage                        */}
          {/* ---------------------------------------------------------- */}
          <div className="relative w-[1200px] h-[700px] overflow-hidden bg-[#F5F2EB]">
            {isFlipping && flipDirection === 'next' ? (
              // When turning NEXT, target incoming page is revealed underneath
              <PageRenderer
                page={targetPageData}
                isLeftPage={false}
                onSelectHighlight={onSelectHighlight}
              />
            ) : (
              // When idle or turning PREV, current base page is underneath
              <PageRenderer
                page={currentBasePageData}
                isLeftPage={false}
                onSelectHighlight={onSelectHighlight}
              />
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* 2. 3D Turning Leaf (Turns forward around left spiral spine) */}
          {/* ---------------------------------------------------------- */}
          {isFlipping && flipDirection === 'next' && (
            <div
              className="absolute top-0 left-0 w-[1200px] h-[700px] preserve-3d flip-origin-left z-20 pointer-events-none"
              style={{
                transform: `rotateY(${flipAngle}deg)`,
              }}
            >
              {/* Front Face: Old Page Turning Away */}
              <div className="absolute inset-0 w-full h-full backface-hidden overflow-hidden bg-[#FAF8F5] shadow-2xl">
                <PageRenderer
                  page={flippingFromPageData}
                  isLeftPage={false}
                  onSelectHighlight={onSelectHighlight}
                />
                {/* Dynamic Page Curvature Lighting */}
                <div
                  className="absolute inset-0 page-curl-highlight pointer-events-none transition-opacity"
                  style={{
                    opacity: Math.sin((-flipAngle * Math.PI) / 180) * 0.55,
                  }}
                />
              </div>

              {/* Back Face: Reverse side of turning leaf */}
              <div
                className="absolute inset-0 w-full h-full backface-hidden overflow-hidden bg-[#FAF8F5] shadow-2xl"
                style={{
                  transform: 'rotateY(180deg)',
                }}
              >
                <PageRenderer
                  page={flippingToPageData}
                  isLeftPage={true}
                  onSelectHighlight={onSelectHighlight}
                />
                <div
                  className="absolute inset-0 page-curl-highlight pointer-events-none transition-opacity"
                  style={{
                    opacity: Math.sin((-flipAngle * Math.PI) / 180) * 0.4,
                  }}
                />
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------- */}
          {/* 3. 3D Turning Leaf (Turns backward from left onto the book) */}
          {/* ---------------------------------------------------------- */}
          {isFlipping && flipDirection === 'prev' && (
            <div
              className="absolute top-0 left-0 w-[1200px] h-[700px] preserve-3d flip-origin-left z-20 pointer-events-none"
              style={{
                transform: `rotateY(${flipAngle}deg)`,
              }}
            >
              {/* Front Face: Incoming Previous Page Falling Flat Onto Book */}
              <div className="absolute inset-0 w-full h-full backface-hidden overflow-hidden bg-[#FAF8F5] shadow-2xl">
                <PageRenderer
                  page={flippingToPageData}
                  isLeftPage={false}
                  onSelectHighlight={onSelectHighlight}
                />
                <div
                  className="absolute inset-0 page-curl-highlight pointer-events-none"
                  style={{
                    opacity: Math.sin((-flipAngle * Math.PI) / 180) * 0.55,
                  }}
                />
              </div>

              {/* Back Face: Reverse side before it flips into view */}
              <div
                className="absolute inset-0 w-full h-full backface-hidden overflow-hidden bg-[#FAF8F5] shadow-2xl"
                style={{
                  transform: 'rotateY(180deg)',
                }}
              >
                <PageRenderer
                  page={flippingFromPageData}
                  isLeftPage={true}
                  onSelectHighlight={onSelectHighlight}
                />
                <div
                  className="absolute inset-0 page-curl-highlight pointer-events-none"
                  style={{
                    opacity: Math.sin((-flipAngle * Math.PI) / 180) * 0.4,
                  }}
                />
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------- */}
          {/* 4. Realistic Metal Book Spiral Binding                     */}
          {/* ---------------------------------------------------------- */}
          <BookSpiral loops={22} isDark={isDarkPage} />

          {/* ---------------------------------------------------------- */}
          {/* 5. Left Click / Drag Interactive Zone                       */}
          {/* ---------------------------------------------------------- */}
          {currentPage > 1 && (
            <div
              onClick={handlePrevPage}
              onPointerDown={(e) => handlePointerDown(e, 'left')}
              className="group absolute top-0 bottom-0 left-12 w-28 z-30 cursor-pointer flex items-center justify-start pl-3 hover:bg-gradient-to-r hover:from-black/5 hover:to-transparent transition-all"
              title="Previous Page (Click or Drag)"
              aria-label="Previous Page"
            >
              <div className="w-10 h-10 rounded-full bg-white/95 border border-[#D1CEC8] shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all text-[#4A3F35]">
                <ChevronLeft className="w-5 h-5" />
              </div>
              <div className="absolute top-3 left-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#E67E22]">
                <CornerDownLeft className="w-4 h-4" />
              </div>
            </div>
          )}

          {/* ---------------------------------------------------------- */}
          {/* 6. Right Click / Drag Interactive Zone                      */}
          {/* ---------------------------------------------------------- */}
          {currentPage < totalPages && (
            <div
              onClick={handleNextPage}
              onPointerDown={(e) => handlePointerDown(e, 'right')}
              className="group absolute top-0 bottom-0 right-0 w-32 z-30 cursor-pointer flex items-center justify-end pr-4 hover:bg-gradient-to-l hover:from-black/5 hover:to-transparent transition-all"
              title="Next Page (Click or Drag)"
              aria-label="Next Page"
            >
              <div className="w-10 h-10 rounded-full bg-white/95 border border-[#D1CEC8] shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all text-[#4A3F35]">
                <ChevronRight className="w-5 h-5" />
              </div>
              <div className="absolute top-3 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#E67E22]">
                <CornerDownRight className="w-4 h-4" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
