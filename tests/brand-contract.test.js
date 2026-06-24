// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const sourceDirectory = new URL('../src/', import.meta.url);
const indexCss = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');
const sharedComponents = readFileSync(new URL('../src/components/shared.jsx', import.meta.url), 'utf8');
const homePage = readFileSync(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8');
const interiorPageNames = [
  'Programs.jsx',
  'Booking.jsx',
  'Directory.jsx',
  'Ustaz.jsx',
  'Media.jsx',
  'Capacity.jsx',
  'Donate.jsx',
  'Volunteer.jsx',
];
const interiorPageSources = interiorPageNames.map((name) => ({
  name,
  source: readFileSync(new URL(`../src/pages/${name}`, import.meta.url), 'utf8'),
}));

function sourceFiles(directory = sourceDirectory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryUrl = new URL(entry.isDirectory() ? `${entry.name}/` : entry.name, directory);

    if (entry.isDirectory()) return sourceFiles(entryUrl);
    return entry.name.endsWith('.css') || entry.name.endsWith('.jsx') ? [entryUrl] : [];
  });
}

const productionSource = sourceFiles().map((file) => readFileSync(file, 'utf8')).join('\n');

describe('Darul Makmur brand contract', () => {
  it('keeps every interior service page on the approved editorial palette and weights', () => {
    const forbidden = /var\(--(?:green|gold|gray)-[^)]*\)|var\(--danger\)|#(?:fff(?:fff)?|fde8e6|7a5800|c0392b|0e2c12|e0b341|3d2c00|7a1a12)\b|(?:linear|radial|conic)-gradient\s*\(|fontWeight\s*:\s*['"]?(?:800|900)['"]?|font-weight\s*:\s*['"]?(?:800|900)['"]?/gi;
    const violations = interiorPageSources.flatMap(({ name, source }) =>
      [...source.matchAll(forbidden)].map((match) => `${name}: ${match[0]}`),
    );

    expect(violations).toEqual([]);
  });

  it('removes the Volunteer impact-dashboard source', () => {
    const volunteerSource = interiorPageSources.find(({ name }) => name === 'Volunteer.jsx')?.source;

    expect(volunteerSource).not.toMatch(/\bIMPACT_STATS\b|Community contribution/);
  });

  it('defines the approved brand color tokens', () => {
    expect(indexCss).toContain('--brand-teal: #145957;');
    expect(indexCss).toContain('--brand-yellow: #FEB616;');
    expect(indexCss).toContain('--brand-sand: #DCC6AC;');
    expect(indexCss).toContain('--brand-cream: #F6ECD1;');
    expect(indexCss).toContain('--brand-charcoal: #5B595A;');
  });

  it('defines the approved typography weights', () => {
    expect(indexCss).toContain('--weight-light: 300;');
    expect(indexCss).toContain('--weight-regular: 400;');
    expect(indexCss).toContain('--weight-medium: 500;');
    expect(indexCss).toContain('--weight-bold: 700;');
  });

  it('keeps temporary dark-band and full-capacity pairings readable', () => {
    expect(sharedComponents).toContain("dot: 'var(--brand-yellow)'");
    expect(sharedComponents).toContain("bg: 'var(--brand-charcoal)'");
    expect(sharedComponents).toContain("text: 'var(--brand-paper)'");
  });

  it('uses teal text on shared yellow status and action controls', () => {
    expect(sharedComponents).toMatch(/filling:\s*{[\s\S]*?bg:\s*'var\(--brand-yellow\)',\s*text:\s*'var\(--brand-teal\)'/);
    expect(sharedComponents).toMatch(/gold:\s*{\s*background:\s*'var\(--brand-yellow\)',\s*color:\s*'var\(--brand-teal\)'/);
  });

  it('uses a teal focus ring on light surfaces and yellow inside teal bands', () => {
    expect(indexCss).toContain('--focus-ring: var(--brand-teal);');
    expect(indexCss).toMatch(/\.dm-section--teal button:focus-visible,[\s\S]*?outline-color:\s*var\(--brand-yellow\);/);
  });

  it('anchors the existing home tagline in a layered editorial hero', () => {
    expect(homePage).toContain('<h1 className="dm-home-hero-title">A Home for Spiritual Growth</h1>');
    expect(homePage).toContain('<p className="dm-home-mosque-name">Masjid Darul Makmur</p>');
    expect(indexCss).toMatch(/\.dm-home-hero\s*{[^}]*position:\s*relative;[^}]*isolation:\s*isolate;/);
    expect(indexCss).toMatch(/\.dm-home-hero::after\s*{[^}]*background:\s*var\(--brand-sand\);/);
    expect(indexCss).toMatch(/\.dm-home-hero::after\s*{[^}]*clip-path:\s*polygon\(14% 0, 100% 0, 100% 100%, 0 100%\);/);
    expect(indexCss).toMatch(/\.dm-home-hero-content\s*{[^}]*align-items:\s*flex-start;[^}]*text-align:\s*left;/);
    expect(indexCss).toMatch(/\.dm-home-hero-image\s*{[^}]*position:\s*absolute;[^}]*width:\s*clamp\(720px, 55vw, 1180px\);/);
    expect(indexCss).toMatch(/\.dm-home-hero-title\s*{[^}]*font-size:\s*clamp/);
  });

  it('keeps mosque imagery structural and un-tinted', () => {
    const home = readFileSync(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8');
    const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');

    expect(home).toContain('/images/darul-makmur-mosque-cutout.png');
    expect(home).not.toContain('Wikimedia Commons');
    expect(home).not.toMatch(/backgroundImage|linear-gradient|radial-gradient|IslamicStar/);
    expect(css).not.toMatch(/\.dm-home-hero[^}]*background-image/);
    expect(css).not.toMatch(/\.dm-home-hero[^}]*linear-gradient/);
    expect(css).toMatch(/\.dm-home-hero-content\s*{[^}]*width:\s*min\(100%, 620px\);/);
    expect(css).toMatch(/\.dm-home-hero-image\s*{[^}]*position:\s*absolute;[^}]*width:\s*clamp\(720px, 55vw, 1180px\);/);
    expect(css).toMatch(/@media \(max-width: 1023px\) \{[\s\S]*?\.dm-home-hero\s*{[^}]*grid-template-columns:\s*1fr;[^}]*min-height:\s*0;/);
  });

  it('rejects all legacy palette aliases and banned literals across production source', () => {
    const sourceWithoutApprovedPaperDefinition = productionSource.replace(/--brand-paper:\s*#FFFFFF;/i, '');
    const legacy = sourceWithoutApprovedPaperDefinition.match(/(?:var\(\s*)?--(?:green|gold|gray|danger|sky|cream)(?:-[\w]+)?(?=\s*[:)])|#(?:fff(?:fff)?|fde8e6|7a5800|c0392b|0e2c12|e0b341|3d2c00|7a1a12)\b|(?:linear|radial|conic)-gradient\s*\(/gi) ?? [];

    expect(legacy).toEqual([]);
  });

  it('rejects extra-bold CSS and JSX font weights in production source', () => {
    const cssWeights = productionSource.match(/font-weight\s*:\s*['"]?(?:800|900)['"]?(?=\s*[,;}])/g) ?? [];
    const jsxWeights = productionSource.match(/fontWeight\s*:\s*['"]?(?:800|900)['"]?(?=\s*[,;}])/g) ?? [];

    expect({ cssWeights, jsxWeights }).toEqual({ cssWeights: [], jsxWeights: [] });
  });

  it('uses the new logo and removes legacy header typography', () => {
    expect(sharedComponents).toContain('src="/logo.png"');
    expect(sharedComponents).not.toContain('Masjid • Yishun');
    expect(sharedComponents).not.toMatch(/fontWeight:\s*900\b/);
  });

  it('keeps the home Religious Services copy free from mojibake', () => {
    expect(homePage).not.toContain('â€”');
  });

  it('uses teal normal text throughout the sand home story', () => {
    expect(indexCss).toMatch(/\.dm-home-story-address\s*{[^}]*color:\s*var\(--brand-teal\);/);
    expect(indexCss).toMatch(/\.dm-home-story-item p\s*{[^}]*color:\s*var\(--brand-teal\);/);
  });
});
