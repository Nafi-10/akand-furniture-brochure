import { CatalogueChapter, CataloguePageData } from '../types';

export const TOTAL_CATALOGUE_PAGES = 169;
export const BASE_PAGE_WIDTH = 1200;
export const BASE_PAGE_HEIGHT = 700;

export const CHAPTERS: CatalogueChapter[] = [
  {
    id: 'intro',
    name: 'About Us & Introduction',
    startPage: 1,
    endPage: 2,
    description: 'The Akand philosophy of smart design, solving living challenges, and timeless craftsmanship.',
    themeColor: '#3D352E',
  },
  {
    id: 'products',
    name: 'Product Catalogue',
    startPage: 3,
    endPage: 51,
    description: 'Curated selection of Akand furniture collections featuring architectural designs and sustainable craftsmanship.',
    themeColor: '#5C5248',
  },
  {
    id: 'living',
    name: 'Architectural Living Collection',
    startPage: 52,
    endPage: 81,
    description: 'Sculptural modular sofas, solid black walnut coffee tables, minimalist credenzas, and ambient lounge settings.',
    themeColor: '#8C7A6B',
  },
  {
    id: 'dining',
    name: 'Executive Dining & Banquet',
    startPage: 82,
    endPage: 103,
    description: 'Ten-seater solid oak banquet tables, ergonomic hand-carved dining chairs, fluted glass sideboards, and dry bars.',
    themeColor: '#7A6B5D',
  },
  {
    id: 'bedroom',
    name: 'Master Sanctuary & Suites',
    startPage: 104,
    endPage: 125,
    description: 'Floating low-profile platform beds, integrated illuminated nightstands, bouclé upholstered headboards, and wardrobes.',
    themeColor: '#6B6055',
  },
  {
    id: 'workspace',
    name: 'Bespoke Executive Workspace',
    startPage: 126,
    endPage: 143,
    description: 'Solid walnut executive desks, full-grain Italian leather swivel chairs, modular library walls, and conference pods.',
    themeColor: '#5C5248',
  },
  {
    id: 'outdoor',
    name: 'Veranda & Solarium Living',
    startPage: 144,
    endPage: 153,
    description: 'Grade-A kiln-dried Burmese teak outdoor lounges, weatherproof sun loungers, fire tables, and alfresco dining.',
    themeColor: '#656A5B',
  },
  {
    id: 'materials',
    name: 'Materials, Finishes & Swatches',
    startPage: 154,
    endPage: 165,
    description: 'Sustainable timber provenance, organic oil finishes, full-grain aniline leathers, Belgian linens, and custom joinery.',
    themeColor: '#85786C',
  },
  {
    id: 'specifications',
    name: 'Specifications & Index',
    startPage: 166,
    endPage: 169,
    description: 'Architectural dimension sheets, maintenance care instructions, warranty credentials, and showroom directory.',
    themeColor: '#3D352E',
  },
];

// Helper to resolve image path with fallback safety for Netlify production
export function getPageImagePath(pageNumber: number): string {
  if (pageNumber === 1) {
    return '/image/CoverPage.png';
  }
  // Pages 3-51 map to 001.png - 049.png
  if (pageNumber >= 3 && pageNumber <= 51) {
    const productIndex = pageNumber - 2;
    const padded = String(productIndex).padStart(3, '0');
    return `/image/${padded}.png`;
  }
  const padded = String(pageNumber).padStart(3, '0');
  return `/image/${padded}.png`;
}

// Generate rich metadata for all 120 pages
export const CATALOGUE_PAGES: CataloguePageData[] = Array.from({ length: TOTAL_CATALOGUE_PAGES }, (_, index) => {
  const pageNum = index + 1;
  const isCover = pageNum === 1;
  const isBackCover = pageNum === TOTAL_CATALOGUE_PAGES;

  // Determine chapter
  const chapter = CHAPTERS.find((c) => pageNum >= c.startPage && pageNum <= c.endPage) || CHAPTERS[0];

  let title = `Akand Collection — Page ${pageNum}`;
  let subtitle = 'Architectural Handcrafted Woodcraft';
  let collection = chapter.name;
  let description = 'Designed with pure geometric clarity and executed in sustainably harvested kiln-dried timber.';
  let woodType = 'American Black Walnut & White Oak';
  let highlights = undefined;

  if (isCover) {
    title = 'AKAND FURNITURE';
    subtitle = 'Master Collection Catalogue 2026 / 2027';
    collection = 'Architectural Editions';
    description = 'Bespoke Architectural Woodcraft & Sustainable Furniture Craftsmanship.';
  } else if (pageNum === 2) {
    title = 'About Us — Akand Furniture';
    subtitle = 'Smart Design. Everyday Solutions.';
    collection = 'About Us';
    description = 'At Akand Furniture, we believe that your home should work for you, not against you. We create smart, stylish furniture designed to solve your everyday living challenges.';
    woodType = 'Smart Design · Sustainable Hardwoods';
  } else if (pageNum >= 3 && pageNum <= 51) {
    // Product pages 3-51 show only images with minimal metadata
    title = '';
    subtitle = '';
    collection = '';
    description = '';
    woodType = '';
  } else if (pageNum >= 52 && pageNum <= 81) {
    const itemNum = pageNum - 51;
    title = `The Elysian Living Suite — Edition 0${itemNum}`;
    subtitle = 'Sculptural Sofas & Low-Profile Coffee Tables';
    collection = 'Architectural Living Collection';
    woodType = itemNum % 2 === 0 ? 'Smoked White Oak & Bouclé' : 'American Black Walnut & Full-Grain Saddle Leather';
    description = 'Generous proportions meet featherweight visual balance. Ergonomic cushions resting on precision-joined solid timber bases.';
    highlights = [
      {
        id: `h-liv-${pageNum}-1`,
        name: 'Elysian 3-Seater Low Profile Sofa',
        category: 'Living Room',
        dimensions: '2800W × 1050D × 720H mm',
        woodType: woodType,
        finish: 'Matte Organic Hardwax Oil',
        priceEstimate: '$4,850',
        sku: `AK-LIV-${String(pageNum).padStart(3, '0')}-A`,
        xPercent: 32,
        yPercent: 48,
        description: 'Featuring high-resilience multi-density foam core with down feather top topper and solid walnut subframe.',
      },
      {
        id: `h-liv-${pageNum}-2`,
        name: 'Kyoto Asymmetric Accent Table',
        category: 'Occasional',
        dimensions: '1200W × 600D × 380H mm',
        woodType: 'Solid Black Walnut',
        finish: 'Natural Tung Oil',
        priceEstimate: '$1,420',
        sku: `AK-LIV-${String(pageNum).padStart(3, '0')}-B`,
        xPercent: 74,
        yPercent: 62,
        description: 'Beveled canted edge with sculptural splayed leg joinery and book-matched tabletop.',
      },
    ];
  } else if (pageNum >= 82 && pageNum <= 103) {
    const itemNum = pageNum - 81;
    title = `The Aethelgard Dining Room — Suite 0${itemNum}`;
    subtitle = 'Solid Timber Banquet Tables & Sculptural Seating';
    collection = 'Executive Dining & Banquet';
    woodType = itemNum % 2 === 0 ? 'French White Oak' : 'Kiln-Dried Walnut & Burnished Brass';
    description = 'Designed to gather generations. Featuring concealed tension rods, hand-planed top surfaces, and butter-smooth chamfered edges.';
    highlights = [
      {
        id: `h-din-${pageNum}-1`,
        name: 'Aethelgard 10-Seater Solid Oak Banquet Table',
        category: 'Dining',
        dimensions: '3200W × 1100D × 760H mm',
        woodType: woodType,
        finish: 'Smoked Oak & Ceramic Matte Poly',
        priceEstimate: '$6,200',
        sku: `AK-DIN-${String(pageNum).padStart(3, '0')}-A`,
        xPercent: 50,
        yPercent: 50,
        description: 'Continuous slab timber with integrated brass butterfly joint stabilizers and central power wireway option.',
      },
    ];
  } else if (pageNum >= 104 && pageNum <= 125) {
    const itemNum = pageNum - 103;
    title = `The Aurelia Sanctuary Suite — Sanctuary 0${itemNum}`;
    subtitle = 'Floating Platform Beds & Tactile Nightstands';
    collection = 'Master Sanctuary & Bedroom';
    woodType = 'American Black Walnut & Muted Nubuck';
    description = 'Calm, architectural rest. Integrated warm LED ambient backlighting and soft-close dovetail drawers in solid cedar linings.';
    highlights = [
      {
        id: `h-bed-${pageNum}-1`,
        name: 'Aurelia King Floating Bedframe',
        category: 'Bedroom',
        dimensions: '2180W × 2250D × 920H mm',
        woodType: 'Solid Walnut & Wool Bouclé',
        finish: 'Low-VOC Natural Satin Oil',
        priceEstimate: '$5,100',
        sku: `AK-BED-${String(pageNum).padStart(3, '0')}-A`,
        xPercent: 45,
        yPercent: 52,
        description: 'Cantilevered structural steel inner spine gives the optical illusion of weightless elevation.',
      },
    ];
  } else if (pageNum >= 126 && pageNum <= 143) {
    const itemNum = pageNum - 125;
    title = `The Sovereign Workspace — Suite 0${itemNum}`;
    subtitle = 'Executive Desks & Modular Architectural Credenzas';
    collection = 'Bespoke Executive Workspace';
    woodType = 'Smoked European Ash & Tuscan Bridle Leather';
    description = 'Commanding authority through understated elegance. Fluted privacy modesty panels, magnetic cable raceways, and secret biometric lock drawers.';
    highlights = [
      {
        id: `h-off-${pageNum}-1`,
        name: 'Sovereign 240 Executive Desk',
        category: 'Workspace',
        dimensions: '2400W × 1000D × 750H mm',
        woodType: 'Smoked Ash & Solid Brass Inlay',
        finish: 'Scratch-Resistant Micro-Ceramic Matte',
        priceEstimate: '$7,400',
        sku: `AK-OFF-${String(pageNum).padStart(3, '0')}-A`,
        xPercent: 52,
        yPercent: 48,
        description: 'Inlaid leather writing pad with flush touch-release Qi wireless charging surfaces and cable pass-throughs.',
      },
    ];
  } else if (pageNum >= 144 && pageNum <= 153) {
    const itemNum = pageNum - 143;
    title = `The Veranda Alfresco Retreat — Suite 0${itemNum}`;
    subtitle = 'Grade-A Plantation Teak & Marine-Grade Stainless Accents';
    collection = 'Veranda & Outdoor Living';
    woodType = 'Grade-A Burmese Plantation Teak';
    description = 'High natural silica and oil content protects against UV degradation, tropical rainfall, and coastal salt air.';
  } else if (pageNum >= 154 && pageNum <= 165) {
    const itemNum = pageNum - 153;
    title = `Material Archive & Finish Swatches — Sheet 0${itemNum}`;
    subtitle = 'Hardwood Provenance, Natural Oils & Upholstery Matrix';
    collection = 'Materials, Finishes & Swatches';
    woodType = 'Timber Specimen Library & Italian Aniline Leathers';
    description = 'Explore tactile samples, durability rub tests (100,000+ Martindale rating), and custom stain possibilities.';
  } else if (pageNum >= 166 && pageNum <= 168) {
    title = `Architectural Dimension Guide & Care Index`;
    subtitle = 'Technical Specifications, Maintenance & Warranty Registry';
    collection = 'Specifications & Index';
    woodType = 'All Timber Editions';
    description = 'Comprehensive measurement schematics, room clearances, seasonal humidity guidance, and our 25-year structural warranty.';
  } else if (isBackCover) {
    title = 'AKAND FURNITURE';
    subtitle = 'Global Showrooms & Bespoke Commission Studio';
    collection = 'Worldwide Atelier';
    description = 'Flagship galleries in Milan, Tokyo, London, New York, and Singapore. Contact your dedicated architectural consultant for bespoke editions.';
  }

  return {
    pageNumber: pageNum,
    chapter: chapter.name,
    title,
    subtitle,
    collection,
    description,
    woodType,
    highlights,
    imagePath: getPageImagePath(pageNum),
    isCover,
    isBackCover,
    accentColor: chapter.themeColor,
  };
});
