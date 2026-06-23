// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const sourceDirectory = new URL('../src/', import.meta.url);
const indexCss = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');
const sharedComponents = readFileSync(new URL('../src/components/shared.jsx', import.meta.url), 'utf8');
const homePage = readFileSync(new URL('../src/pages/Home.jsx', import.meta.url), 'utf8');

function sourceFiles(directory = sourceDirectory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryUrl = new URL(entry.isDirectory() ? `${entry.name}/` : entry.name, directory);

    if (entry.isDirectory()) return sourceFiles(entryUrl);
    return entry.name.endsWith('.css') || entry.name.endsWith('.jsx') ? [entryUrl] : [];
  });
}

const productionSource = sourceFiles().map((file) => readFileSync(file, 'utf8')).join('\n');

describe('Darul Makmur brand contract', () => {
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
    expect(indexCss).toContain('--green-200: var(--brand-cream);');
    expect(indexCss).toContain('--green-300: var(--brand-sand);');
    expect(indexCss).toContain('--danger: var(--brand-charcoal);');
    expect(sharedComponents).toContain("dot: 'var(--brand-yellow)'");
    expect(sharedComponents).toContain("bg: 'var(--brand-charcoal)'");
    expect(sharedComponents).toContain("text: 'var(--brand-paper)'");
  });

  it('uses teal text on shared yellow status and action controls', () => {
    expect(sharedComponents).toMatch(/filling:\s*{[\s\S]*?bg:\s*'var\(--brand-yellow\)',\s*text:\s*'var\(--brand-teal\)'/);
    expect(sharedComponents).toMatch(/gold:\s*{\s*background:\s*'var\(--brand-yellow\)',\s*color:\s*'var\(--brand-teal\)'/);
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
