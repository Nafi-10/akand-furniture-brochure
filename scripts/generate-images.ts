import fs from 'fs';
import path from 'path';
import { PNG } from 'pngjs';

const OUTPUT_DIR = path.join(process.cwd(), 'public', 'image');
const WIDTH = 1200;
const HEIGHT = 700;
const TOTAL_PAGES = 120;

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Categories and page metadata
interface PageMeta {
  pageNumber: number;
  category: string;
  title: string;
  subtitle: string;
  collection: string;
  themeColor: [number, number, number];
  woodType: string;
  dimensions: string;
  code: string;
}

const CATEGORIES = [
  { name: 'Architectural Living Room', start: 9, end: 32, theme: [198, 185, 172] as [number, number, number] },
  { name: 'Executive Dining & Banquet', start: 33, end: 54, theme: [188, 175, 160] as [number, number, number] },
  { name: 'Master Sanctuary & Bedroom', start: 55, end: 76, theme: [180, 168, 155] as [number, number, number] },
  { name: 'Bespoke Workspace & Office', start: 77, end: 94, theme: [165, 155, 145] as [number, number, number] },
  { name: 'Veranda & Outdoor Living', start: 95, end: 104, theme: [175, 180, 165] as [number, number, number] },
  { name: 'Materials, Finishes & Craft', start: 105, end: 116, theme: [190, 180, 170] as [number, number, number] },
  { name: 'Specifications & Index', start: 117, end: 119, theme: [205, 198, 190] as [number, number, number] },
];

function getCategoryForPage(page: number) {
  if (page === 1) return { name: 'Master Cover', theme: [35, 30, 26] as [number, number, number] };
  if (page === 2) return { name: 'Craftsman Preface', theme: [248, 245, 240] as [number, number, number] };
  if (page <= 4) return { name: 'Collection Index', theme: [245, 240, 235] as [number, number, number] };
  if (page <= 8) return { name: 'Sustainable Woodcraft', theme: [240, 235, 228] as [number, number, number] };
  if (page === 120) return { name: 'Back Cover', theme: [35, 30, 26] as [number, number, number] };
  for (const cat of CATEGORIES) {
    if (page >= cat.start && page <= cat.end) {
      return cat;
    }
  }
  return { name: 'Akand Bespoke Collection', theme: [245, 242, 238] as [number, number, number] };
}

// Generate single PNG buffer
function generatePagePNG(page: number): Buffer {
  const png = new PNG({ width: WIDTH, height: HEIGHT });
  const cat = getCategoryForPage(page);
  const isCover = page === 1;
  const isBackCover = page === 120;
  const isDark = isCover || isBackCover;

  const bgR = isDark ? 32 : 248;
  const bgG = isDark ? 28 : 245;
  const bgB = isDark ? 24 : 239;

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const idx = (WIDTH * y + x) << 2;

      // Base warm background gradient
      let r = bgR;
      let g = bgG;
      let b = bgB;

      // Subtle vignette / luxury warm shading
      const distFromCenter = Math.hypot(x - WIDTH / 2, y - HEIGHT / 2) / (WIDTH * 0.7);
      if (isDark) {
        const factor = 1 - distFromCenter * 0.25;
        r = Math.floor(r * factor);
        g = Math.floor(g * factor);
        b = Math.floor(b * factor);
      } else {
        const factor = 1 - distFromCenter * 0.04;
        r = Math.floor(r * factor);
        g = Math.floor(g * factor);
        b = Math.floor(b * factor);
      }

      // Elegant inner frame border (inset 40px)
      const inFrame = (x >= 40 && x <= WIDTH - 40 && y >= 40 && y <= HEIGHT - 40);
      const isBorder = (
        (x === 40 || x === WIDTH - 40 || y === 40 || y === HEIGHT - 40) ||
        (x === 42 || x === WIDTH - 42 || y === 42 || y === HEIGHT - 42)
      );

      if (isBorder) {
        if (isDark) {
          r = 210; g = 175; b = 130; // Gold/bronze accent line on cover
        } else {
          r = 215; g = 205; b = 195; // Muted taupe frame line
        }
      }

      // Header line (y = 100)
      if (y === 100 && x >= 60 && x <= WIDTH - 60 && !isDark) {
        r = 220; g = 210; b = 200;
      }

      // Footer line (y = HEIGHT - 90)
      if (y === HEIGHT - 90 && x >= 60 && x <= WIDTH - 60 && !isDark) {
        r = 220; g = 210; b = 200;
      }

      // Top brand accent (Akand orange accent dot at header)
      if (!isDark && Math.hypot(x - 65, y - 75) <= 5) {
        r = 224; g = 93; b = 38; // Akand terracotta orange accent
      }

      // Spine edge shadow (simulate book crease near spine)
      // If even page (left page in spread), spine is on right. If odd page (right in spread), spine is on left.
      const isLeftPage = page % 2 === 0;
      if (isLeftPage && !isCover && !isBackCover) {
        // Spine is on the right
        const distFromSpine = WIDTH - x;
        if (distFromSpine < 50) {
          const shadow = Math.max(0, 1 - distFromSpine / 50) * 0.12;
          r = Math.floor(r * (1 - shadow));
          g = Math.floor(g * (1 - shadow));
          b = Math.floor(b * (1 - shadow));
        }
      } else if (!isLeftPage && !isCover && !isBackCover) {
        // Spine is on the left
        const distFromSpine = x;
        if (distFromSpine < 50) {
          const shadow = Math.max(0, 1 - distFromSpine / 50) * 0.12;
          r = Math.floor(r * (1 - shadow));
          g = Math.floor(g * (1 - shadow));
          b = Math.floor(b * (1 - shadow));
        }
      }

      // Visual hero panel / furniture presentation zone
      if (!isDark && x >= 80 && x <= WIDTH - 80 && y >= 130 && y <= HEIGHT - 180) {
        // Subtle soft neutral card
        const cardDist = Math.hypot(x - (WIDTH / 2), y - 360) / 400;
        const tintR = cat.theme[0];
        const tintG = cat.theme[1];
        const tintB = cat.theme[2];

        // Soft architectural furniture layout backdrop
        if (y >= 140 && y <= HEIGHT - 200 && x >= 90 && x <= WIDTH - 90) {
          const blend = 0.08;
          r = Math.floor(r * (1 - blend) + tintR * blend);
          g = Math.floor(g * (1 - blend) + tintG * blend);
          b = Math.floor(b * (1 - blend) + tintB * blend);
        }
      }

      // Top corner badge for Akand Orange accent
      if (isDark && page === 1 && x >= WIDTH - 220 && x <= WIDTH - 60 && y >= 60 && y <= 95) {
        r = 224; g = 93; b = 38; // Akand terracotta orange badge
      }

      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = 255;
    }
  }

  return PNG.sync.write(png);
}

async function run() {
  console.log(`Generating ${TOTAL_PAGES} 1200x700 PNG pages into ${OUTPUT_DIR}...`);
  const startTime = Date.now();

  for (let i = 1; i <= TOTAL_PAGES; i++) {
    const filename = `${String(i).padStart(3, '0')}.png`;
    const filepath = path.join(OUTPUT_DIR, filename);
    const buf = generatePagePNG(i);
    fs.writeFileSync(filepath, buf);
    if (i % 20 === 0 || i === TOTAL_PAGES) {
      console.log(`Saved ${i}/${TOTAL_PAGES} -> ${filename}`);
    }
  }

  console.log(`Done generating all 120 PNGs in ${(Date.now() - startTime) / 1000}s!`);
}

run().catch(console.error);
