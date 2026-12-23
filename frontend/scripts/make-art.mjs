// Draws the site's artwork: original line drawings inspired by Mithila painting, the art of the Janakpur region.
// Run `node scripts/make-art.mjs` after editing. The results are plain SVG files in public/art.
import { mkdirSync, writeFileSync } from 'node:fs';

const C = { forest: '#15372a', leaf: '#2f6b4f', mint: '#a9c9ae', paper: '#fbf7ea', sun: '#f2b632', ember: '#d9621c', deep: '#0e271d' };
const n = (value) => Math.round(value * 10) / 10;
const at = (x, y, turn, content, scale = 1) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(turn)})${scale === 1 ? '' : ` scale(${scale})`}">${content}</g>`;
const path = (d, fill = 'none', stroke = 'none', width = 0) =>
  `<path d="${d}" fill="${fill}"${stroke === 'none' ? '' : ` stroke="${stroke}" stroke-width="${width}"`}/>`;
const dot = (x, y, r, fill) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}"/>`;
const ring = (r, stroke, width, fill = 'none') => `<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const times = (count, make) => Array.from({ length: count }, (_, index) => make(index)).join('');
const around = (count, make, start = 0) => times(count, (i) => `<g transform="rotate(${n(start + (360 / count) * i)})">${make(i)}</g>`);

/** A leaf growing along +x: double outline, midrib and hatching, the basic mark of the style. */
function leaf(length, width, fill, line) {
  const blade = (l, w, x = 0) => `M${n(x)} 0Q${n(x + l * 0.45)} ${n(-w)} ${n(x + l)} 0Q${n(x + l * 0.45)} ${n(w)} ${n(x)} 0Z`;
  const veins = times(Math.floor(length / 9) - 2, (i) => {
    const x = 14 + i * 9;
    const t = x / length;
    const reach = width * 0.72 * 2 * t * (1 - t) * 0.95;
    return `M${n(x)} 0L${n(x + 5)} ${n(-reach)}M${n(x)} 0L${n(x + 5)} ${n(reach)}`;
  });
  return path(blade(length, width), fill, line, 2.4) + path(blade(length * 0.84, width * 0.74, length * 0.07), 'none', line, 1)
    + path(`M0 0L${n(length * 0.92)} 0${veins}`, 'none', line, 1.1);
}

/** A fish facing +x, with scales in rows. */
function fish(body, belly, line, accent) {
  const outline = 'M-70 0Q-20 -44 46 -22Q66 -12 74 0Q66 12 46 22Q-20 44 -70 0Z';
  const scales = times(6, (column) => times(5, (row) => {
    const x = -44 + column * 13;
    const y = -20 + row * 10 + (column % 2) * 5;
    return Math.abs(y) < 25 - Math.abs(x + 6) * 0.32 ? `M${x} ${y - 5}q8 5 0 10` : '';
  }));
  return path('M-62 0L-104 -30Q-92 0 -104 30Z', accent, line, 2.4) + path('M-68 0L-97 -16M-68 0L-98 -5M-68 0L-98 6M-68 0L-97 17', 'none', line, 1.2)
    + path('M-22 -26Q-4 -52 26 -28', accent, line, 2.2) + path('M-10 27Q4 46 20 26', accent, line, 2.2)
    + path(outline, body, line, 2.6) + path('M40 -23Q26 0 40 23Q60 16 74 0Q60 -16 40 -23Z', belly, line, 2)
    + path(scales, 'none', line, 1.5) + dot(54, -4, 5.5, C.paper) + dot(55, -4, 2.6, C.deep) + path('M72 1Q66 6 60 6', 'none', line, 1.4);
}

function lotus(radius, petal, inner, line, core = C.sun) {
  const one = (r, w, fill) => path(`M0 0Q${-w} ${n(-r * 0.6)} 0 ${-r}Q${w} ${n(-r * 0.6)} 0 0Z`, fill, line, 2)
    + path(`M0 ${n(-r * 0.3)}L0 ${n(-r * 0.82)}M-4 ${n(-r * 0.35)}L-4 ${n(-r * 0.66)}M4 ${n(-r * 0.35)}L4 ${n(-r * 0.66)}`, 'none', line, 1);
  return around(10, () => one(radius, radius * 0.36, petal)) + around(10, () => one(radius * 0.68, radius * 0.25, inner), 18)
    + ring(n(radius * 0.25), line, 2, core) + around(8, () => dot(0, -radius * 0.15, 2, line)) + dot(0, 0, 2.6, line);
}

/** The sun: rings of triangles, dots and petals. */
function sunDisc(r, line) {
  return around(32, (i) => path(`M-7 ${-r}L0 ${-(r + (i % 2 ? 20 : 34))}L7 ${-r}Z`, i % 2 ? C.sun : C.ember))
    + ring(r, line, 3, C.sun) + ring(r - 8, line, 1.4) + around(40, () => path(`M-5 ${-(r - 9)}L0 ${-(r - 21)}L5 ${-(r - 9)}`, 'none', line, 1.3))
    + ring(r - 23, line, 1.4, C.ember) + around(24, () => dot(0, -(r - 31), 2.6, C.paper)) + ring(r - 39, line, 1.4, C.sun);
}

function bird(line) {
  const feathers = times(6, (i) => at(-26, 6, 158 + i * 11, leaf(92 - Math.abs(i - 2) * 6, 11, [C.leaf, C.ember, C.sun][i % 3], line) + dot(76 - Math.abs(i - 2) * 6, 0, 3, C.paper)));
  return feathers + path('M-34 4Q-14 -30 18 -20Q28 -52 44 -54Q58 -52 56 -38Q50 -34 46 -24Q44 22 4 26Q-20 26 -34 4Z', C.mint, line, 2.4)
    + path('M55 -46L72 -40L56 -37Z', C.sun, line, 1.6) + dot(47, -44, 3.4, C.paper) + dot(47.6, -44, 1.6, C.deep)
    + path('M40 -54L36 -68M44 -55L44 -70M48 -54L53 -67', 'none', line, 1.6) + dot(36, -69, 2.6, C.ember) + dot(44, -71, 2.6, C.sun) + dot(53.5, -68, 2.6, C.ember)
    + path('M-22 2Q-4 -18 16 -8Q14 12 -6 14Q-18 12 -22 2Z', C.leaf, line, 1.8) + path('M-14 2Q0 -8 12 -3M-12 7Q0 0 10 3', 'none', line, 1.2)
    + path('M0 26L-3 44M10 25L9 44M-9 45L4 44M3 45L16 44', 'none', line, 2);
}

/** Double line filled with triangles and dots, as painted around the edge of a picture. */
function band(width, height, line, fills, step = 24) {
  const teeth = times(Math.ceil(width / step), (i) => {
    const x = i * step;
    return path(`M${x} ${height - 5}L${x + step / 2} 7L${x + step} ${height - 5}Z`, fills[i % fills.length], line, 1.3)
      + path(`M${x + step / 2} ${n(height * 0.52)}L${x + step / 2} ${height - 6}`, 'none', line, 1) + dot(x, 9, 1.8, line);
  });
  return path(`M0 2H${width}M0 ${height - 2}H${width}`, 'none', line, 2) + teeth;
}

/** The college book: two pages with fanned sheets, after the logo. */
function book(line) {
  const page = (fill) => path('M4 26C6 -22 66 -40 150 -78V10C96 40 34 34 4 92Z', fill, line, 2.6)
    + times(5, (i) => path(`M${22 + i * 3} ${22 + i * 11 - 14}C${48 + i} ${n(-2 + i * 11)} ${92} ${n(-16 + i * 12)} ${136} ${n(-46 + i * 13)}`, 'none', line, 1.3));
  const sheets = (a, b) => path('M160 -74V16C108 48 40 44 8 100', 'none', a, 6) + path('M172 -66V24C120 58 48 54 12 108', 'none', b, 6);
  return sheets(C.ember, C.sun) + `<g transform="scale(-1 1)">${sheets(C.leaf, C.mint)}</g>` + page(C.ember) + `<g transform="scale(-1 1)">${page(C.leaf)}</g>`;
}

const svg = (width, height, content, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"${extra} stroke-linejoin="round" stroke-linecap="round">${content}</svg>\n`;
const mirror = (content) => content + `<g transform="scale(-1 1)">${content}</g>`;

/** Learning as a tree: it grows from the book, between water and sun. */
function hero() {
  const L = C.paper;
  const branch = (d) => path(d, 'none', L, 9) + path(d, 'none', C.forest, 5) + path(d, 'none', C.sun, 1.6);
  const side = [
    branch('M6 60C8 -10 40 -50 118 -64'), branch('M4 0C10 -60 60 -120 150 -140'), branch('M2 -70C8 -130 40 -180 104 -214'),
    at(118, -64, -8, leaf(74, 24, C.leaf, L)), at(86, -57, 48, leaf(56, 19, C.sun, C.forest)), at(80, -56, -72, leaf(58, 20, C.ember, L)), at(48, -36, 62, leaf(46, 16, C.leaf, L)),
    at(150, -140, -10, leaf(76, 25, C.ember, L)), at(112, -131, 52, leaf(58, 20, C.leaf, L)), at(104, -128, -66, leaf(60, 20, C.sun, C.forest)), at(62, -104, 58, leaf(48, 16, C.ember, L)),
    at(104, -214, -26, leaf(70, 23, C.leaf, L)), at(74, -196, 38, leaf(56, 19, C.ember, L)), at(60, -186, -84, leaf(54, 18, C.leaf, L)), at(30, -146, -100, leaf(44, 15, C.sun, C.forest)),
    at(196, 26, 0, bird(L), 0.92),
  ].join('');
  const waves = times(4, (row) => path(times(22, (i) => `${i ? '' : `M${-10} ${462 + row * 21}`}q15 -11 30 0`), 'none', row % 2 ? C.mint : C.leaf, 2));
  return svg(640, 560, [
    at(320, 196, 0, `<g opacity=".96">${sunDisc(118, C.forest)}</g>`),
    at(320, 300, 0, mirror(side)),
    at(320, 300, 0, path('M-9 74C-5 0 -4 -120 0 -196C4 -120 5 0 9 74Z', C.sun, L, 3) + path('M0 60V-170', 'none', C.forest, 1.4)),
    at(320, 104, 0, lotus(50, C.ember, C.paper, C.forest)),
    waves, at(148, 500, -4, fish(C.sun, C.ember, C.forest, C.ember), 0.86), at(492, 500, 4, `<g transform="scale(-1 1)">${fish(C.ember, C.sun, C.paper, C.sun)}</g>`, 0.86),
    at(320, 402, 0, book(L), 1.08),
    at(320, 536, 0, lotus(26, C.paper, C.mint, C.forest)),
  ].join(''));
}

/** Information technology: a lotus whose petals are wired like a circuit. */
function technology() {
  const wire = (i) => path(i % 2 ? 'M0 -96V-128L22 -150V-178' : 'M0 -96V-186', 'none', C.paper, 3) + `<circle cx="${i % 2 ? 22 : 0}" cy="${i % 2 ? -184 : -193}" r="8" fill="${i % 2 ? C.sun : C.forest}" stroke="${C.paper}" stroke-width="3"/>`;
  return svg(420, 420, at(210, 210, 0, around(16, wire) + ring(96, C.paper, 3, C.forest) + ring(88, C.paper, 1.3) + around(28, () => path('M-6 -87L0 -76L6 -87', 'none', C.sun, 1.6)) + lotus(72, C.sun, C.paper, C.forest, C.ember)));
}

/** Agriculture: grain under the sun, with furrows. */
function agriculture() {
  const L = C.forest;
  const stalk = (h, lean) => path(`M0 0Q${lean * 0.2} ${-h * 0.5} ${lean} ${-h}`, 'none', L, 3.4)
    + times(7, (i) => {
      const t = 0.5 + i * 0.075;
      const x = 0.4 * lean * t * (1 - t) + lean * t * t;
      return at(x, -h * t, -90 + 34, leaf(30, 11, C.ember, L)) + at(x, -h * t, -90 - 34, leaf(30, 11, C.paper, L));
    }) + at(lean, -h, -90 + lean * 0.12, leaf(34, 11, C.ember, L)) + at(lean * 0.03, -h * 0.2, -24, leaf(80, 13, C.leaf, L)) + at(lean * 0.05, -h * 0.28, -156, leaf(76, 13, C.leaf, L));
  const furrows = times(5, (row) => path(`M0 ${342 + row * 18}Q105 ${322 + row * 18} 210 ${342 + row * 18}T420 ${342 + row * 18}`, 'none', L, row % 2 ? 1.4 : 3));
  return svg(420, 420, at(300, 112, 0, around(20, (i) => path(`M-6 -60L0 ${i % 2 ? -76 : -90}L6 -60Z`, C.ember)) + ring(60, L, 3, C.paper) + ring(51, L, 1.4) + ring(38, L, 1.4, C.ember) + around(14, () => dot(0, -44.5, 2.4, L)))
    + at(92, 352, 0, stalk(236, -20)) + at(172, 356, 0, stalk(296, 8)) + at(256, 352, 0, stalk(206, 24)) + at(338, 352, 0, stalk(168, 14)) + furrows);
}

/** Social work: people in a ring, hands joined. */
function community() {
  const L = C.forest;
  const person = (i) => {
    const cloth = [C.ember, C.leaf, C.sun][i % 3];
    return path('M-46 -118Q-24 -132 0 -128Q24 -132 46 -118', 'none', L, 7) + path('M-13 -134H13L30 -78H-30Z', cloth, L, 2.6)
      + path('M-24 -92H24M-22 -98H22', 'none', C.paper, 2) + times(5, (k) => dot(-16 + k * 8, -84, 1.8, C.paper))
      + `<circle cy="-152" r="15" fill="${C.paper}" stroke="${L}" stroke-width="2.6"/>` + path('M-14 -157Q0 -178 14 -157Q0 -164 -14 -157Z', L) + dot(-5, -151, 1.8, L) + dot(5, -151, 1.8, L);
  };
  return svg(420, 420, at(210, 210, 0, ring(190, L, 2.6) + around(60, () => path('M-7 -189L0 -178L7 -189', 'none', C.ember, 1.8)) + around(9, person) + lotus(58, C.ember, C.paper, L)));
}

/** A pond that repeats sideways without a seam: the waves are 30 wide and nothing crosses the edges. */
function pond() {
  const row = (y, colour, width) => path(`M0 ${y}${'q7.5 -10 15 0t15 0'.repeat(32)}`, 'none', colour, width);
  const swim = (x, y, scale, flip, ...colours) => at(x, y, flip ? 5 : -5, flip ? `<g transform="scale(-1 1)">${fish(...colours)}</g>` : fish(...colours), scale);
  const pad = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${n(w * 0.2)}" fill="${C.leaf}" stroke="${C.mint}" stroke-width="2"/>`;
  // Half a lotus, resting on its leaf.
  const flower = (x, y, r, petal, inner) => pad(x, y + 3, r * 1.25) + at(x, y, 0, [-72, -48, -24, 72, 48, 24, 0].map((turn) =>
    `<g transform="rotate(${turn})">${path(`M0 0Q${n(-r * 0.36)} ${n(-r * 0.6)} 0 ${-r}Q${n(r * 0.36)} ${n(-r * 0.6)} 0 0Z`, Math.abs(turn) % 48 ? petal : inner, C.forest, 1.8)}${path(`M0 ${n(-r * 0.3)}V${n(-r * 0.78)}`, 'none', C.forest, 1)}</g>`).join(''));
  return svg(960, 190, [
    row(72, C.mint, 2), row(100, C.leaf, 2), row(128, C.mint, 1.4), row(156, C.leaf, 2), row(182, C.leaf, 1.4),
    flower(120, 70, 46, C.ember, C.paper), pad(205, 80, 26), flower(610, 70, 38, C.sun, C.paper), pad(535, 79, 22), pad(840, 76, 30),
    swim(330, 118, 0.72, false, C.sun, C.ember, C.forest, C.ember), swim(465, 152, 0.5, false, C.mint, C.leaf, C.forest, C.sun),
    swim(745, 128, 0.72, true, C.ember, C.sun, C.paper, C.sun), swim(130, 146, 0.5, true, C.ember, C.sun, C.paper, C.sun),
  ].join(''), ' width="960" height="190"');
}

const art = {
  pond: pond(),
  book: svg(360, 200, at(180, 88, 0, book(C.paper))),
  hero: hero(), technology: technology(), agriculture: agriculture(), community: community(),
  // Two teeth per tile, so the colours repeat cleanly.
  'border-dark': svg(96, 28, band(96, 28, C.paper, [C.ember, C.sun, C.leaf, C.sun]), ' width="96" height="28"'),
  'border-light': svg(96, 28, band(96, 28, C.forest, [C.ember, C.sun, C.leaf, C.sun]), ' width="96" height="28"'),
  fish: svg(400, 170, at(120, 62, -6, fish(C.sun, C.ember, C.paper, C.ember)) + at(278, 112, 5, `<g transform="scale(-1 1)">${fish(C.ember, C.sun, C.paper, C.sun)}</g>`)),
  lotus: svg(240, 240, at(120, 120, 0, lotus(108, C.ember, C.sun, C.paper, C.paper))),
  bird: svg(240, 180, at(140, 104, 0, bird(C.paper), 1.25)),
  branch: svg(360, 180, path('M10 160C90 150 190 110 340 40', 'none', C.paper, 7) + path('M10 160C90 150 190 110 340 40', 'none', C.sun, 2)
    + [[70, 150, -70, 62], [96, 142, 42, 56], [140, 128, -76, 70], [168, 116, 34, 60], [214, 99, -78, 66], [240, 88, 30, 58], [286, 66, -80, 54]].map(([x, y, turn, size], i) => at(x, y, turn, leaf(size, size * 0.32, [C.ember, C.leaf, C.sun][i % 3], i % 3 === 2 ? C.forest : C.paper))).join('')),
};

const out = new URL('../public/art/', import.meta.url);
mkdirSync(out, { recursive: true });
for (const [name, content] of Object.entries(art)) {
  writeFileSync(new URL(`${name}.svg`, out), content);
  console.log(name, `${Math.round(content.length / 102.4) / 10} KB`);
}
