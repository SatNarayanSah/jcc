// Draws the site's artwork: flat geometric tiles on an 80-unit grid, in the two colours of the college logo.
// Run `node scripts/make-art.mjs` after editing. The results are plain SVG files in public/art.
import { mkdirSync, writeFileSync } from 'node:fs';

const C = { forest: '#0b4a2e', fern: '#1b6f47', mint: '#cfe8d6', white: '#ffffff', orange: '#f58233' };
const CELL = 80;

// Each shape fills one cell.
const square = (fill) => `<rect x="12" y="12" width="56" height="56" rx="10" fill="${fill}"/>`;
const disc = (fill, r = 28) => `<circle cx="40" cy="40" r="${r}" fill="${fill}"/>`;
const ring = (stroke) => `<circle cx="40" cy="40" r="21" fill="none" stroke="${stroke}" stroke-width="14"/>`;
const leaf = (fill, flip) => `<path d="${flip ? 'M4 4A72 72 0 0 1 76 76A72 72 0 0 1 4 4Z' : 'M76 4A72 72 0 0 1 4 76A72 72 0 0 1 76 4Z'}" fill="${fill}"/>`;
const person = (fill) => `<circle cx="40" cy="22" r="16" fill="${fill}"/><path d="M6 78A34 34 0 0 1 74 78Z" fill="${fill}"/>`;
const quarter = (fill, turn) => `<path d="M0 0H80A80 80 0 0 1 0 80Z" fill="${fill}" transform="rotate(${turn} 40 40)"/>`;

const grid = (rows) => rows.flatMap((row, y) => row.map((shape, x) => shape && `<g transform="translate(${x * CELL} ${y * CELL})">${shape}</g>`)).filter(Boolean).join('');
const svg = (columns, rows, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${columns * CELL} ${rows * CELL}" width="${columns * CELL}" height="${rows * CELL}">${content}</svg>\n`;

const { forest, fern, mint, white, orange } = C;
const art = {
  // Information technology: a network. On fern.
  technology: svg(3, 3, `<path d="M40 40H200V120H120V200H200M40 40V200H120" fill="none" stroke="${forest}" stroke-width="12" stroke-linejoin="round"/>` + grid([
    [square(white), disc(mint, 18), square(orange)],
    [disc(mint, 18), square(mint), disc(white, 18)],
    [square(orange), disc(white, 18), square(mint)],
  ])),
  // Agriculture: a field of leaves and the sun. On mint.
  agriculture: svg(3, 3, grid([
    [leaf(forest), leaf(fern, true), disc(orange, 36)],
    [leaf(fern), leaf(forest, true), leaf(fern)],
    [leaf(forest), leaf(fern, true), leaf(forest)],
  ])),
  // Social work: people together. On orange.
  community: svg(3, 3, grid([
    [person(forest), person(white), person(forest)],
    [person(white), person(forest), person(mint)],
    [person(forest), person(mint), person(white)],
  ])),
  // All three together, for page headings and the sign-in page. On forest; repeats in both directions.
  pattern: svg(6, 4, grid([
    [leaf(mint), square(fern), person(orange), quarter(fern, 0), disc(white), leaf(fern, true)],
    [quarter(fern, 180), person(white), leaf(fern, true), ring(orange), leaf(mint), square(fern)],
    [disc(orange), leaf(fern), square(mint), person(fern), quarter(fern, 90), ring(white)],
    [person(fern), ring(mint), quarter(fern, 270), leaf(orange, true), square(fern), person(mint)],
  ])),
};

const out = new URL('../public/art/', import.meta.url);
mkdirSync(out, { recursive: true });
for (const [name, content] of Object.entries(art)) {
  writeFileSync(new URL(`${name}.svg`, out), content);
  console.log(name, `${Math.round(content.length / 102.4) / 10} KB`);
}
