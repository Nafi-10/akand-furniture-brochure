import React, { useState } from 'react';
import { CataloguePageData, ProductHighlight } from '../types';
import { AkandLogo } from './AkandLogo';
import { AboutUsPage } from './AboutUsPage';
import { Eye, Info, Sparkles, Box, ShieldCheck, Compass } from 'lucide-react';

interface PageRendererProps {
  page: CataloguePageData;
  isLeftPage?: boolean;
  onSelectHighlight?: (highlight: ProductHighlight) => void;
  className?: string;
}

export const PageRenderer: React.FC<PageRendererProps> = ({
  page,
  isLeftPage = false,
  onSelectHighlight,
  className = '',
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const isCover = page.isCover || page.pageNumber === 1;
  const isBackCover = page.isBackCover || page.pageNumber === 169;
  const isDark = isCover || isBackCover;

  return (
    <div
      id={`catalogue-page-${page.pageNumber}`}
      className={`relative w-[1200px] h-[700px] select-none overflow-hidden ${
        isDark ? 'bg-[#231E1A] text-[#FAF8F5]' : 'bg-[#FAF8F5] text-[#2C2621]'
      } ${className}`}
      style={{
        width: '1200px',
        height: '700px',
      }}
    >
      {/* 1. Underlying PNG Image from /public/image/001.png ... 120.png */}
      <img
        src={page.imagePath}
        alt={`Akand Furniture Page ${page.pageNumber}`}
        className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${
          imageLoaded && !imageError ? 'opacity-100' : 'opacity-0'
        }`}
        loading="eager"
        referrerPolicy="no-referrer"
        onLoad={() => setImageLoaded(true)}
        onError={() => {
          setImageError(true);
          setImageLoaded(true);
        }}
      />

      {/* 2. Visual Layer & Editorial Design (Overlay with spiral margin clearance) */}
      <div className="absolute inset-0 flex flex-col justify-between p-10 pl-20 pr-12 pointer-events-auto">
        {/* Cover Design */}
        {isCover ? (
          imageError ? (
            <div className="h-full w-full flex flex-col justify-between border border-[#44382F]/70 p-12 bg-gradient-to-br from-[#29231E] via-[#211B17] to-[#1A1613]">
              {/* Top Bar on Cover */}
              <div className="flex items-center justify-between">
                <AkandLogo isDark />
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E67E22]/20 border border-[#E67E22]/50 text-[#E67E22] text-xs font-semibold tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Annual Edition 2026/2027</span>
                </div>
              </div>

              {/* Middle Main Branding on Cover */}
              <div className="my-auto max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-0.5 w-12 bg-[#E67E22]" />
                  <span className="text-[#C8BEB2] text-xs tracking-[0.3em] uppercase font-semibold">
                    Architectural Furniture Portfolio
                  </span>
                </div>
                <h1 className="font-display text-5xl font-bold tracking-tight text-[#FAF8F5] leading-none mb-4">
                  AKAND
                  <span className="text-[#E67E22]">.</span>
                </h1>
                <p className="font-editorial italic text-3xl text-[#D8CEC4] font-normal leading-tight mb-6">
                  Master Woodcraft, Generational Joinery & Timeless Architecture
                </p>
                <p className="text-sm text-[#A89D91] leading-relaxed max-w-lg">
                  One hundred and twenty curated pages of solid hardwoods, precision craftsmanship, and quiet luxury for architectural residences and global hospitality.
                </p>
              </div>

              {/* Bottom Footer on Cover */}
              <div className="flex items-end justify-between border-t border-[#44382F] pt-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C8073] block mb-1">
                    Provenance & Sustainable Forestry
                  </span>
                  <span className="text-xs text-[#D8CEC4] font-medium">
                    FSC-Certified Black Walnut · White Oak · Burmese Teak
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#8C8073] block mb-1">
                    Catalogue Reference
                  </span>
                  <span className="font-mono text-xs text-[#E67E22] font-semibold">
                    VOL. XXIV / 120 PAGES
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Cover Image loaded: clean subtle framing */
            <div className="h-full w-full pointer-events-none" />
          )
        ) : isBackCover ? (
          /* Back Cover Design */
          <div className="h-full w-full flex flex-col justify-between border border-[#44382F]/70 p-12 bg-gradient-to-br from-[#241E1A] via-[#1E1916] to-[#151210]">
            <div className="flex items-center justify-between">
              <AkandLogo isDark />
              <div className="flex items-center gap-1.5 text-xs text-[#C8BEB2]">
                <ShieldCheck className="w-4 h-4 text-[#E0592A]" />
                <span>25-Year Structural Warranty</span>
              </div>
            </div>

            <div className="my-auto max-w-xl">
              <h2 className="font-display text-3xl font-bold text-[#FAF8F5] mb-3">
                Experience Akand Worldwide
              </h2>
              <p className="font-editorial italic text-xl text-[#D8CEC4] mb-6">
                Direct Atelier Consultations & Bespoke Commissions
              </p>
              <div className="grid grid-cols-2 gap-6 text-xs text-[#A89D91]">
                <div>
                  <h4 className="font-bold text-[#FAF8F5] uppercase tracking-wider mb-1">Milan Gallery</h4>
                  <p>Via della Spiga, 14</p>
                  <p>20121 Milano, Italy</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#FAF8F5] uppercase tracking-wider mb-1">Tokyo Atelier</h4>
                  <p>Minami-Aoyama 5-Chome</p>
                  <p>Minato-ku, Tokyo, Japan</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#FAF8F5] uppercase tracking-wider mb-1">New York Studio</h4>
                  <p>SoHo Design District</p>
                  <p>New York, NY 10012</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#FAF8F5] uppercase tracking-wider mb-1">Digital Concierge</h4>
                  <p>bespoke@akandfurniture.com</p>
                  <p>www.akandfurniture.com</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#44382F] pt-6 text-[10px] text-[#7A6E62]">
              <span>© 2026 AKAND FURNITURE CO. ALL RIGHTS RESERVED.</span>
                  <span className="text-[#E0592A] font-mono font-semibold">PAGE 169 OF 169</span>
            </div>
          </div>
        ) : page.pageNumber === 2 ? (
          /* Dedicated Custom About Us Page (Page 2 directly following cover) */
          <AboutUsPage />
        ) : page.pageNumber >= 3 && page.pageNumber <= 51 ? (
          /* Product Catalogue Pages (3-51): Show only image, no overlay */
          <div className="h-full w-full pointer-events-none" />
        ) : (
          /* Standard Editorial Inside Pages (Pages 52+) */
          <div className="h-full w-full flex flex-col justify-between">
            {/* Top Running Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#E5DFD5]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E0592A]" />
                <span className="font-display text-xs tracking-[0.18em] font-semibold text-[#3D352E] uppercase">
                  {page.collection}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-[#73665A]">
                <span className="font-editorial italic">{page.woodType || 'Solid Kiln-Dried Hardwood'}</span>
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#EFE9DF] text-[#3D352E]">
                  P. {String(page.pageNumber).padStart(3, '0')}
                </span>
              </div>
            </div>

            {/* Center Content Zone */}
            <div className="relative my-auto py-4">
              {page.pageNumber === 3 || page.pageNumber === 4 ? (
                /* Collection Index */
                <div>
                  <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#E0592A] block mb-2">
                    Portfolio Directory
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[#2C2621] mb-6">
                    Master Collection Index
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3.5 rounded bg-[#F3EFEA] border border-[#E5DFD5]">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-xs text-[#2C2621]">01. Architectural Living</span>
                        <span className="font-mono text-xs text-[#E0592A] font-semibold">Pages 09–32</span>
                      </div>
                      <p className="text-[11px] text-[#73665A]">Modular sofas, walnut coffee tables, credenzas.</p>
                    </div>
                    <div className="p-3.5 rounded bg-[#F3EFEA] border border-[#E5DFD5]">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-xs text-[#2C2621]">02. Executive Dining</span>
                        <span className="font-mono text-xs text-[#E0592A] font-semibold">Pages 33–54</span>
                      </div>
                      <p className="text-[11px] text-[#73665A]">10-seater oak banquet tables, sculpted chairs.</p>
                    </div>
                    <div className="p-3.5 rounded bg-[#F3EFEA] border border-[#E5DFD5]">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-xs text-[#2C2621]">03. Master Sanctuary</span>
                        <span className="font-mono text-xs text-[#E0592A] font-semibold">Pages 55–76</span>
                      </div>
                      <p className="text-[11px] text-[#73665A]">Floating platform beds, tactile nightstands.</p>
                    </div>
                    <div className="p-3.5 rounded bg-[#F3EFEA] border border-[#E5DFD5]">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-xs text-[#2C2621]">04. Bespoke Workspace</span>
                        <span className="font-mono text-xs text-[#E0592A] font-semibold">Pages 77–94</span>
                      </div>
                      <p className="text-[11px] text-[#73665A]">Solid walnut executive desks, library walls.</p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Regular Product & Architectural Spread Pages (Pages 5-119) */
                <div className="grid grid-cols-12 gap-8 items-center">
                  {/* Left Column: Product Title & Editorial Prose */}
                  <div className="col-span-5 space-y-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#E0592A] block mb-1">
                        {page.chapter}
                      </span>
                      <h2 className="font-display text-2xl font-bold text-[#2C2621] leading-tight mb-2">
                        {page.title}
                      </h2>
                      <p className="font-editorial italic text-base text-[#615448] leading-relaxed">
                        {page.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-[#73665A] leading-relaxed">
                      {page.description}
                    </p>

                    {/* Specifications Card */}
                    <div className="p-3 rounded bg-[#F3EFEA]/90 border border-[#E5DFD5] space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#8C7E70] font-medium">Material Composition</span>
                        <span className="font-semibold text-[#2C2621] text-right">{page.woodType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8C7E70] font-medium">Standard Sizing</span>
                        <span className="font-mono font-medium text-[#2C2621]">Custom Architectural Fit</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8C7E70] font-medium">Finish Treatment</span>
                        <span className="font-semibold text-[#2C2621]">Hand-Rubbed Organic Oils</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Architectural Presentation Graphic & Interactive Hotspots */}
                  <div className="col-span-7 relative h-[420px] rounded-lg border border-[#E5DFD5] bg-gradient-to-br from-[#F5F2EB] to-[#EBE4D8] p-6 flex flex-col justify-between overflow-hidden shadow-inner">
                    {/* Architectural Blueprint / Silhouette Grid lines */}
                    <div
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(#8C7E70 1px, transparent 1px)`,
                        backgroundSize: '24px 24px',
                      }}
                    />

                    {/* Top Corner Badge */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-widest text-[#7A6D60] uppercase">
                        FIG. {String(page.pageNumber).padStart(3, '0')} // ARCHITECTURAL SCHEMATIC
                      </span>
                      <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#E67E22] bg-[#FAF8F5] px-2.5 py-1 rounded-full shadow-xs border border-[#E5DFD5]">
                        <Compass className="w-3 h-3" />
                        <span>Interactive Piece</span>
                      </div>
                    </div>

                    {/* Central Furniture Visual Illustration Component */}
                    <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
                      <div className="w-24 h-24 rounded-full bg-[#E5DFD5]/60 flex items-center justify-center mb-3 shadow-xs border border-[#D8CEC4]">
                        <Box className="w-10 h-10 text-[#4A3F35]" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#4A3F35] mb-1">
                        {page.title.split('—')[0]}
                      </h3>
                      <p className="text-xs text-[#73665A] max-w-sm">
                        Handcrafted in solid timber with seamless mortise-and-tenon joinery.
                      </p>
                    </div>

                    {/* Interactive Hotspots on the page */}
                    {page.highlights?.map((hl) => (
                      <div
                        key={hl.id}
                        className="absolute z-20"
                        style={{
                          left: `${hl.xPercent}%`,
                          top: `${hl.yPercent}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (onSelectHighlight) {
                              onSelectHighlight(hl);
                            }
                          }}
                          onMouseEnter={() => setActiveHotspot(hl.id)}
                          onMouseLeave={() => setActiveHotspot(null)}
                          className="group relative flex items-center justify-center w-8 h-8 rounded-full bg-[#E67E22] text-white shadow-lg hover:scale-110 active:scale-95 transition-transform duration-150 cursor-pointer"
                          aria-label={`View specs for ${hl.name}`}
                        >
                          <span className="absolute -inset-1 rounded-full bg-[#E67E22]/30 animate-ping" />
                          <Eye className="w-4 h-4 relative z-10" />

                          {/* Hover Tooltip Preview */}
                          {activeHotspot === hl.id && (
                            <div className="absolute left-10 bottom-0 w-64 p-3 rounded-xl bg-[#4A3F35] text-white text-left shadow-2xl border border-white/10 z-50 pointer-events-none">
                              <span className="text-[10px] text-[#E67E22] uppercase font-bold tracking-wider block">
                                {hl.category} · {hl.sku}
                              </span>
                              <h4 className="font-display text-xs font-bold text-white mb-1">{hl.name}</h4>
                              <p className="text-[11px] text-white/80 line-clamp-2 mb-1.5">{hl.description}</p>
                              <div className="flex justify-between items-center text-[10px] font-mono text-[#E67E22] border-t border-white/10 pt-1">
                                <span>{hl.dimensions}</span>
                                <span>{hl.priceEstimate}</span>
                              </div>
                            </div>
                          )}
                        </button>
                      </div>
                    ))}

                    {/* Bottom Feature Tag */}
                    <div className="relative z-10 flex items-center justify-between text-[11px] text-[#73665A] border-t border-[#E0D8CE] pt-3">
                      <span>Standard Lead Time: 4–6 Weeks</span>
                      <span className="font-mono text-[#E67E22] font-semibold">SKU: AK-{String(page.pageNumber).padStart(4, '0')}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Running Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-[#E5DFD5] text-xs text-[#8C7E70]">
              <span className="tracking-widest uppercase text-[10px]">
                AKAND FURNITURE // ARCHITECTURAL EDITIONS
              </span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-medium text-[#2C2621]">
                  {page.pageNumber}
                </span>
                <span>/</span>
                <span className="font-mono">{120}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spine Crease Shading Overlay */}
      {!isCover && !isBackCover && (
        <div
          className={`absolute top-0 bottom-0 w-24 pointer-events-none ${
            isLeftPage
              ? 'right-0 page-spine-shadow-left'
              : 'left-0 page-spine-shadow-right'
          }`}
        />
      )}
    </div>
  );
};
