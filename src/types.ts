export interface ProductHighlight {
  id: string;
  name: string;
  category: string;
  dimensions: string;
  woodType: string;
  finish: string;
  priceEstimate?: string;
  sku: string;
  xPercent: number; // 0-100% position on 1200x700 page
  yPercent: number; // 0-100% position on 1200x700 page
  description: string;
}

export interface CataloguePageData {
  pageNumber: number;
  chapter: string;
  title: string;
  subtitle: string;
  collection: string;
  description: string;
  woodType?: string;
  highlights?: ProductHighlight[];
  imagePath: string;
  isCover?: boolean;
  isBackCover?: boolean;
  accentColor?: string;
}

export interface CatalogueChapter {
  id: string;
  name: string;
  startPage: number;
  endPage: number;
  description: string;
  themeColor: string;
}

export type ViewMode = 'spread' | 'single';

export interface FlipAnimationState {
  isFlipping: boolean;
  direction: 'next' | 'prev' | null;
  progress: number; // 0 to 1 (or 0 to 180 deg)
  isDragging: boolean;
  dragStartX: number;
  dragCurrentX: number;
  dragPageSide: 'left' | 'right' | null;
}

export interface ZoomState {
  scale: number;
  x: number;
  y: number;
  isPanning: boolean;
}
