import fs from 'fs';
import path from 'path';
import UPNG from 'upng-js';

const WIDTH = 1200;
const HEIGHT = 630;

const VARIANTS = [
  {
    filename: 'og-image.png',
    label: 'Default / Homepage',
    bgStart: [11, 19, 43],     // #0B132B
    bgEnd: [17, 30, 56],       // #111E38
    glow: [37, 99, 235],       // #2563EB
    primary: [37, 99, 235],    // #2563EB
    secondary: [56, 189, 248], // #38BDF8
    squircle: [30, 58, 138],   // #1E3A8A
    motif: 'default',
  },
  {
    filename: 'og-image-tools.png',
    label: 'Image Tools Category & Tools',
    bgStart: [13, 18, 48],     // Deep Indigo Navy
    bgEnd: [22, 28, 70],
    glow: [79, 70, 229],       // #4F46E5 Indigo
    primary: [79, 70, 229],    // #4F46E5
    secondary: [56, 189, 248], // #38BDF8 Sky
    squircle: [49, 46, 129],   // #312E81
    motif: 'image',
  },
  {
    filename: 'og-pdf-tools.png',
    label: 'PDF Tools Category & Tools',
    bgStart: [28, 14, 32],     // Deep Crimson Slate
    bgEnd: [44, 18, 42],
    glow: [225, 29, 72],       // #E11D48 Rose
    primary: [225, 29, 72],    // #E11D48
    secondary: [251, 113, 133],// #FB7185
    squircle: [136, 19, 55],   // #881337
    motif: 'pdf',
  },
  {
    filename: 'og-student-tools.png',
    label: 'Student Tools Category & Tools',
    bgStart: [9, 28, 29],      // Deep Emerald Slate
    bgEnd: [15, 42, 40],
    glow: [5, 150, 105],       // #059669 Emerald
    primary: [5, 150, 105],    // #059669
    secondary: [52, 211, 153], // #34D399
    squircle: [6, 78, 59],     // #064E3B
    motif: 'student',
  },
  {
    filename: 'og-utility-tools.png',
    label: 'Daily Utilities & Productivity Hub',
    bgStart: [28, 20, 12],     // Deep Amber Slate
    bgEnd: [42, 29, 16],
    glow: [217, 119, 6],       // #D97706 Amber
    primary: [217, 119, 6],    // #D97706
    secondary: [251, 191, 36], // #FBBF24
    squircle: [120, 53, 15],   // #78350F
    motif: 'utility',
  },
  {
    filename: 'og-guides.png',
    label: 'Guides Hub & Articles',
    bgStart: [21, 14, 44],     // Deep Violet Slate
    bgEnd: [32, 21, 64],
    glow: [124, 58, 237],      // #7C3AED Violet
    primary: [124, 58, 237],   // #7C3AED
    secondary: [167, 139, 250],// #A78BFA
    squircle: [76, 29, 149],   // #4C1D95
    motif: 'guides',
  },
];

function generateOgVariant(variant) {
  const buffer = new Uint8Array(WIDTH * HEIGHT * 4);

  // Fill background gradient + radial glow
  for (let y = 0; y < HEIGHT; y++) {
    const t = y / HEIGHT;
    const r = Math.round(variant.bgStart[0] + (variant.bgEnd[0] - variant.bgStart[0]) * t);
    const g = Math.round(variant.bgStart[1] + (variant.bgEnd[1] - variant.bgStart[1]) * t);
    const b = Math.round(variant.bgStart[2] + (variant.bgEnd[2] - variant.bgStart[2]) * t);

    for (let x = 0; x < WIDTH; x++) {
      const idx = (y * WIDTH + x) * 4;

      const dx = x - 260;
      const dy = y - 180;
      const dist = Math.sqrt(dx * dx + dy * dy);
      let glow = 0;
      if (dist < 440) {
        glow = Math.max(0, (1 - dist / 440) * 0.30);
      }

      // Secondary bottom-right subtle glow
      const dx2 = x - 960;
      const dy2 = y - 460;
      const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
      let glow2 = 0;
      if (dist2 < 380) {
        glow2 = Math.max(0, (1 - dist2 / 380) * 0.22);
      }

      const pr = Math.min(255, Math.round(r + glow * variant.glow[0] + glow2 * variant.secondary[0]));
      const pg = Math.min(255, Math.round(g + glow * variant.glow[1] + glow2 * variant.secondary[1]));
      const pb = Math.min(255, Math.round(b + glow * variant.glow[2] + glow2 * variant.secondary[2]));

      buffer[idx] = pr;
      buffer[idx + 1] = pg;
      buffer[idx + 2] = pb;
      buffer[idx + 3] = 255;
    }
  }

  function fillRect(rx, ry, rw, rh, cr, cg, cb, ca = 255) {
    for (let y = Math.max(0, ry); y < Math.min(HEIGHT, ry + rh); y++) {
      for (let x = Math.max(0, rx); x < Math.min(WIDTH, rx + rw); x++) {
        const idx = (y * WIDTH + x) * 4;
        const alpha = ca / 255;
        buffer[idx] = Math.round(buffer[idx] * (1 - alpha) + cr * alpha);
        buffer[idx + 1] = Math.round(buffer[idx + 1] * (1 - alpha) + cg * alpha);
        buffer[idx + 2] = Math.round(buffer[idx + 2] * (1 - alpha) + cb * alpha);
        buffer[idx + 3] = 255;
      }
    }
  }

  // Top decorative accent bar
  fillRect(0, 0, WIDTH, 10, ...variant.primary);
  fillRect(0, 10, WIDTH / 2, 4, ...variant.secondary);

  // Decorative badge pill at top-left
  fillRect(100, 96, 260, 44, 255, 255, 255, 20);
  fillRect(100, 96, 6, 44, ...variant.secondary);

  // Brand icon squircle at (100, 185) size 104x104
  fillRect(100, 185, 104, 104, ...variant.squircle);
  fillRect(117, 202, 70, 16, ...variant.secondary); // Top T crossbar
  fillRect(143, 218, 18, 54, ...variant.primary);   // Vertical T stem

  // Content card wireframe blocks on left
  fillRect(100, 330, 520, 28, 255, 255, 255, 230);
  fillRect(100, 376, 380, 22, ...variant.secondary, 210);
  fillRect(100, 424, 460, 14, 255, 255, 255, 95);
  fillRect(100, 450, 410, 14, 255, 255, 255, 75);

  // Right-side category-specific visual motif panel
  fillRect(740, 120, 360, 390, 255, 255, 255, 14);
  fillRect(740, 120, 360, 6, ...variant.primary);

  if (variant.motif === 'image') {
    // Frame + resolution aspect bars
    fillRect(790, 175, 260, 180, ...variant.squircle, 200);
    fillRect(810, 195, 220, 140, ...variant.secondary, 55);
    fillRect(830, 215, 44, 44, ...variant.secondary, 220);
    fillRect(790, 385, 260, 18, ...variant.primary, 200);
    fillRect(790, 420, 180, 14, 255, 255, 255, 120);
  } else if (variant.motif === 'pdf') {
    // Stacked document pages
    fillRect(825, 165, 190, 250, 255, 255, 255, 35);
    fillRect(805, 185, 190, 250, ...variant.squircle, 230);
    fillRect(805, 185, 190, 42, ...variant.primary);
    fillRect(830, 255, 140, 14, 255, 255, 255, 190);
    fillRect(830, 285, 140, 14, 255, 255, 255, 140);
    fillRect(830, 315, 100, 14, ...variant.secondary, 220);
  } else if (variant.motif === 'student') {
    // Calculator grid & chart bars
    fillRect(800, 170, 240, 64, ...variant.squircle, 230);
    fillRect(820, 192, 120, 20, ...variant.secondary, 230);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        fillRect(
          800 + col * 84,
          254 + row * 66,
          72,
          50,
          ...(row === 2 && col === 2 ? variant.primary : [255, 255, 255]),
          row === 2 && col === 2 ? 240 : 40
        );
      }
    }
  } else if (variant.motif === 'utility') {
    // Developer terminal / JSON structure bars
    fillRect(785, 170, 270, 280, 15, 23, 42, 210);
    fillRect(805, 190, 16, 16, ...variant.primary);
    fillRect(830, 190, 16, 16, ...variant.secondary);
    fillRect(805, 235, 110, 14, ...variant.secondary, 220);
    fillRect(830, 265, 180, 14, 255, 255, 255, 160);
    fillRect(830, 295, 150, 14, ...variant.primary, 220);
    fillRect(830, 325, 200, 14, 255, 255, 255, 130);
    fillRect(805, 355, 90, 14, ...variant.secondary, 220);
  } else if (variant.motif === 'guides') {
    // Editorial guide cards & chapters
    fillRect(790, 170, 260, 82, ...variant.squircle, 220);
    fillRect(810, 192, 160, 16, ...variant.secondary, 240);
    fillRect(810, 218, 210, 12, 255, 255, 255, 150);
    fillRect(790, 272, 260, 82, 255, 255, 255, 28);
    fillRect(810, 294, 180, 16, 255, 255, 255, 210);
    fillRect(810, 320, 140, 12, ...variant.secondary, 190);
    fillRect(790, 374, 260, 82, 255, 255, 255, 20);
    fillRect(810, 396, 150, 16, 255, 255, 255, 180);
  } else {
    // Default 2x2 suite grid
    fillRect(790, 175, 120, 120, ...variant.squircle, 220);
    fillRect(810, 195, 48, 14, ...variant.secondary);
    fillRect(930, 175, 120, 120, 255, 255, 255, 30);
    fillRect(950, 195, 48, 14, ...variant.primary);
    fillRect(790, 315, 120, 120, 255, 255, 255, 30);
    fillRect(810, 335, 48, 14, ...variant.primary);
    fillRect(930, 315, 120, 120, ...variant.squircle, 180);
    fillRect(950, 335, 48, 14, ...variant.secondary);
  }

  const pngBuffer = UPNG.encode([buffer.buffer], WIDTH, HEIGHT, 0);
  const outPath = path.resolve('public', variant.filename);
  fs.writeFileSync(outPath, Buffer.from(pngBuffer));
  console.log(`Successfully generated public/${variant.filename} (${pngBuffer.byteLength} bytes)`);
}

/**
 * Generates raster PNG favicons (apple-touch-icon.png 180x180 and favicon-48x48.png 48x48)
 * with the Tooleora Precision Apex "T" icon on a clean white (#FFFFFF) background.
 */
function generateBrandIconPng(filename, size) {
  const buffer = new Uint8Array(size * size * 4);

  // Fill with clean white background (#FFFFFF)
  for (let i = 0; i < size * size * 4; i += 4) {
    buffer[i] = 255;
    buffer[i + 1] = 255;
    buffer[i + 2] = 255;
    buffer[i + 3] = 255;
  }

  // Coordinate space mapped from 64x64 viewBox with 4x4 supersampling for crisp edges
  const samples = 4;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let rSum = 0;
      let gSum = 0;
      let bSum = 0;

      for (let sy = 0; sy < samples; sy++) {
        for (let sx = 0; sx < samples; sx++) {
          const ux = ((px + (sx + 0.5) / samples) / size) * 64;
          const uy = ((py + (sy + 0.5) / samples) / size) * 64;

          // Subtle outer border frame for white-on-white visibility
          const isTopBar =
            uy >= 14.5 &&
            uy <= 23.0 &&
            ux >= 14.5 + Math.max(0, (19.5 - uy) * 0.85) &&
            ux <= 50.5;

          const isStem =
            uy >= 26.5 &&
            uy <= 49.5 &&
            ux >= 26.5 &&
            ux <= 39.5 &&
            !(uy < 29.5 && ux < 26.5 + (29.5 - uy) * 0.9);

          if (isTopBar) {
            // Royal Cobalt #2563EB (37, 99, 235)
            rSum += 37;
            gSum += 99;
            bSum += 235;
          } else if (isStem) {
            // Deep Sapphire #1D4ED8 (29, 78, 216)
            rSum += 29;
            gSum += 78;
            bSum += 216;
          } else {
            // White background #FFFFFF
            rSum += 255;
            gSum += 255;
            bSum += 255;
          }
        }
      }

      const idx = (py * size + px) * 4;
      const totalSamples = samples * samples;
      buffer[idx] = Math.round(rSum / totalSamples);
      buffer[idx + 1] = Math.round(gSum / totalSamples);
      buffer[idx + 2] = Math.round(bSum / totalSamples);
      buffer[idx + 3] = 255;
    }
  }

  const pngBuffer = UPNG.encode([buffer.buffer], size, size, 0);
  const outPath = path.resolve('public', filename);
  fs.writeFileSync(outPath, Buffer.from(pngBuffer));
  console.log(`Successfully generated public/${filename} (${size}x${size}, ${pngBuffer.byteLength} bytes)`);
}

generateBrandIconPng('apple-touch-icon.png', 180);
generateBrandIconPng('favicon-48x48.png', 48);

for (const variant of VARIANTS) {
  generateOgVariant(variant);
}


