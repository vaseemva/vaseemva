// Tiny drawing kit used by every piece. No dependencies: text is drawn as outlines, so it looks the same everywhere.
import fs from 'node:fs';
const FONTS = JSON.parse(fs.readFileSync(new URL('./glyphs.json', import.meta.url)));
// Rozha One pairs that need tightening at poster size.
Object.assign(FONTS.display.kern, { Va: -70, An: -8, wa: -14, Vo: -60, Ta: -60, Pa: -30 });

export const C = {
  ink: '#170a26', ink2: '#26103b', plum: '#3d1a57', paper: '#fff2d8', dim: '#c9b3d9',
  marigold: '#ffb021', coral: '#ff5b45', lilac: '#b79bff', sky: '#3ec6f0', lime: '#c9e265', rose: '#ff7fb0',
};

const r1 = (n) => Math.round(n * 10) / 10;
export const f = r1;

const shift = (d, s, x, y) => {
  let i = 0;
  return d.replace(/-?\d+/g, (n) => r1(i++ % 2 ? y + n * s : x + n * s))
    .replace(/(\d) -/g, '$1-');
};

/** Lay out one line. Returns { d, w, glyphs:[{d,x,w}] }. */
export function layout(str, { font = 'text', size = 24, x = 0, y = 0, anchor = 'start', track = 0 } = {}) {
  const F = FONTS[font], s = size / 1000;
  let pen = 0; const items = []; let prev = '';
  for (const c of String(str)) {
    const g = F.g[c]; if (!g) throw new Error(`No glyph "${c}" in ${font}`);
    pen += (F.kern[prev + c] || 0) * s;
    items.push([g, pen]); pen += g[0] * s + track; prev = c;
  }
  const w = pen - track, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const glyphs = items.map(([g, p]) => ({ d: g[1] ? shift(g[1], s, x0 + p, y) : '', x: x0 + p, w: g[0] * s }));
  return { w, x: x0, glyphs, d: glyphs.map((g) => g.d).join('') };
}
export const width = (str, o) => layout(str, o).w;
export const T = (str, o = {}) => `<path d="${layout(str, o).d}" fill="${o.fill || C.paper}"${o.attr ? ' ' + o.attr : ''}/>`;

/** Smooth closed or open curve through points (quadratic midpoints: small and clean). */
export function smooth(p, closed = false) {
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], P = (q) => `${r1(q[0])} ${r1(q[1])}`;
  if (closed) {
    let d = `M${P(mid(p[p.length - 1], p[0]))}`;
    p.forEach((q, i) => (d += `Q${P(q)} ${P(mid(q, p[(i + 1) % p.length]))}`));
    return d + 'Z';
  }
  let d = `M${P(p[0])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${P(p[i])} ${P(mid(p[i], p[i + 1]))}`;
  return d + `L${P(p[p.length - 1])}`;
}

/** Banknote ring: sine petals at evenly spaced phases weave into an engraved lace band. */
export function ring({ r, petals, amp, lines, pinch = 0.45, lobes = petals / 2 }) {
  let d = '';
  const steps = petals * 9;
  for (let k = 0; k < lines; k++) {
    const ph = (k / lines) * Math.PI * 2, pts = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const q = r + amp * (1 - pinch + pinch * Math.cos(lobes * a)) * Math.sin(petals * a + ph);
      pts.push([Math.cos(a) * q, Math.sin(a) * q]);
    }
    d += smooth(pts, true);
  }
  return d;
}

/** Braided ribbon. Repeats every `period`, so it can slide forever without a seam. */
export function braid({ w, period, amp, lines, y = 0 }) {
  let d = '';
  for (let k = 0; k < lines; k++) {
    const ph = (k / lines) * Math.PI * 2, pts = [];
    for (let x = 0; x <= w + 1; x += period / 14) {
      const a = (x / period) * Math.PI * 2;
      pts.push([x, y + amp * Math.sin(a + ph) * (0.62 + 0.38 * Math.cos(a))]);
    }
    d += smooth(pts);
  }
  return d;
}

/** Camera for flat plates in 3D. theta = turn, phi = how far we look down. */
export function camera(theta, phi) {
  const t = (theta * Math.PI) / 180, p = (phi * Math.PI) / 180;
  const a = Math.cos(t), b = Math.sin(t) * Math.sin(p), c = -Math.sin(t), d = Math.cos(t) * Math.sin(p);
  return {
    m: `matrix(${[a, b, c, d].map((v) => v.toFixed(4)).join(' ')} 0 0)`,
    pt: (u, v, z = 0) => [a * u + c * v, b * u + d * v - z * Math.cos(p)],
    z: Math.cos(p),
  };
}

export const rr = (x, y, w, h, r, attr = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" ${attr}/>`;
export const circ = (x, y, r, attr = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" ${attr}/>`;
export const tick = (x, y, s, color, sw = 4, attr = '') =>
  `<path d="M${f(x - s)} ${f(y)}l${f(s * 0.7)} ${f(s * 0.7)}l${f(s * 1.3)} ${f(-s * 1.4)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${attr}/>`;

/** A ₹ coin, face-on. */
export const coin = (x, y, r, attr = '') => `<g ${attr}>${circ(x, y, r, `fill="#d97b06"`)}${circ(x, y - r * 0.06, r * 0.94, `fill="${C.marigold}"`)}${circ(x, y - r * 0.06, r * 0.74, `fill="none" stroke="#a85a00" stroke-width="${f(r * 0.07)}"`)}${T('₹', { font: 'bold', size: r * 1.15, x, y: y + r * 0.34, anchor: 'middle', fill: '#6b3300' })}</g>`;

export function svg({ w, h, title, css = '', defs = '', body, r = 28 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"><style>${css.replace(/\s*\n\s*/g, '')}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><defs><clipPath id="page"><rect width="${w}" height="${h}" rx="${r}"/></clipPath>${defs}</defs><g clip-path="url(#page)">${body}</g></svg>\n`;
}
const OUT = new URL('../assets/', import.meta.url);
export function save(name, s) { fs.mkdirSync(OUT, { recursive: true }); fs.writeFileSync(new URL(name, OUT), s); console.log(name.padEnd(28), (s.length / 1024).toFixed(0) + ' KB'); }
