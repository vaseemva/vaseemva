// Hero: a phone that opens up into the layers of the app inside it.
import { C, T, layout, ring, braid, camera, rr, circ, tick, svg, save, smooth, f } from './lib.mjs';

const W = 260, H = 520, R = 40, LOOP = 16;
const cam = camera(35, 38);
const plate = (attr, i = 0) => rr(-W / 2 + i, -H / 2 + i, W - 2 * i, H - 2 * i, R - i, attr);

function extrude(top, side, edge, depth) {
  let s = '';
  for (let k = depth; k > 0; k -= 1) s += `<g transform="translate(0 ${k})"><g transform="${cam.m}">${plate(`fill="${k > depth - 2 ? edge : side}"`)}</g></g>`;
  return s + `<g transform="${cam.m}">${plate(`fill="${top}"`)}</g>`;
}
const onPlate = (s, attr = '') => `<g transform="${cam.m}" ${attr}>${s}</g>`;

// ---- three app screens, drawn flat in a 232 x 492 area centred on 0,0
const x0 = -104, x1 = 104;
const pay = () => `${rr(-116, -246, 232, 492, 28, `fill="${C.marigold}"`)}
  ${circ(0, -150, 34, `fill="${C.ink}"`)}${T('₹', { font: 'bold', size: 40, x: 0, y: -137, anchor: 'middle', fill: C.marigold })}
  ${T('Pay by UPI', { size: 21, x: 0, y: -84, anchor: 'middle', fill: C.ink })}
  ${T('₹2,499', { font: 'bold', size: 62, x: 0, y: -18, anchor: 'middle', fill: C.ink })}
  ${[0, 1, 2, 3].map((i) => circ(-45 + i * 30, 32, 8, `fill="${C.ink}" class="pin p${i}"`)).join('')}
  ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => rr(-86 + c * 62, 66 + r * 34, 48, 25, 9, `fill="#e79300"`)).join('')).join('')}
  ${rr(-96, 178, 192, 50, 25, `fill="${C.ink}"`)}${T('Pay now', { font: 'bold', size: 24, x: 0, y: 211, anchor: 'middle', fill: C.marigold })}`;
const loan = () => {
  const step = (y, t, i) => `${circ(-86, y, 13, `fill="${C.ink}"`)}${tick(-86, y + 0.5, 5.5, C.lilac, 3.2)}${T(t, { font: 'bold', size: 21, x: -62, y: y + 8, fill: C.ink })}`;
  return `${rr(-116, -246, 232, 492, 28, `fill="${C.lilac}"`)}
  ${T('Loan', { font: 'display', size: 60, x: x0, y: -150, fill: C.ink })}${T('application', { size: 24, x: x0 + 2, y: -120, fill: C.ink })}
  <path d="M-86-62V126" stroke="${C.ink}" stroke-width="3" opacity=".4"/>
  ${step(-62, 'Customer details', 0)}${step(1, 'KYC check', 1)}${step(64, 'Credit review', 2)}${step(127, 'Sanction letter', 3)}
  ${rr(-104, 172, 208, 54, 16, `fill="${C.ink}"`)}${T('Approved', { font: 'bold', size: 26, x: 0, y: 207, anchor: 'middle', fill: C.lilac })}`;
};
const line = [[-104, 30], [-82, 12], [-62, 24], [-40, -14], [-18, -2], [4, -40], [28, -26], [52, -70], [76, -62], [104, -104]];
const invest = () => `${rr(-116, -246, 232, 492, 28, `fill="${C.sky}"`)}
  ${T('Portfolio', { size: 23, x: x0, y: -190, fill: C.ink })}${T('₹1,39,000', { font: 'bold', size: 46, x: x0, y: -146, fill: C.ink })}
  <path d="${smooth(line)}L104 60L-104 60Z" fill="${C.ink}" opacity=".14"/><path d="${smooth(line)}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" pathLength="100" class="draw"/>
  ${[['Stocks', .82], ['Mutual funds', .64], ['Insurance', .4]].map(([t, v], i) => `${T(t, { font: 'bold', size: 21, x: x0, y: 104 + i * 48, fill: C.ink })}${rr(x0, 112 + i * 48, 208, 9, 4.5, `fill="${C.ink}" opacity=".18"`)}${rr(x0, 112 + i * 48, 208 * v, 9, 4.5, `fill="${C.ink}"`)}`).join('')}`;

// ---- what sits on the inner layers. Text runs up the long edge, the part that stays visible when open.
const edge = (big, small, col) => `<g transform="translate(${W / 2 - 22} ${H / 2 - 44}) rotate(-90)">${T(big, { font: 'display', size: 46, fill: col })}${T(small, { size: 25, x: layout(big, { font: 'display', size: 46 }).w + 16, y: -2, fill: col })}</g>`;
const blocArt = () => { // event -> state graph along the short edge
  const n = [[-96, 214], [-50, 176], [-4, 220], [38, 184]];
  return `<path d="${n.map((p, i) => (i ? 'L' : 'M') + p).join('')}" fill="none" stroke="${C.ink}" stroke-width="4"/>${n.map((p, i) => circ(p[0], p[1], 14, `fill="${i % 2 ? C.ink : C.paper}" stroke="${C.ink}" stroke-width="4"`)).join('')}`;
};
const domainArt = () => `${[0, 1, 2].map((i) => rr(-104 + i * 50, 172 + i * 0, 40, 56, 9, `fill="none" stroke="${C.ink}" stroke-width="4"`)).join('')}${[0, 1, 2].map((i) => tick(-84 + i * 50, 200, 7, C.ink, 4)).join('')}`;
const dataArt = () => [0, 1, 2].map((i) => { const x = -84 + i * 52, hex = (r) => Array.from({ length: 6 }, (_, k) => [f(x + r * Math.cos((k * Math.PI) / 3 + .52)), f(198 + (i % 2) * 6 + r * Math.sin((k * Math.PI) / 3 + .52))]).join(' '); return `<polygon points="${hex(24)}" fill="${C.ink}"/><polygon points="${hex(12)}" fill="${C.lime}"/>`; }).join('');

const GAP = 122;
const layers = [
  { id: 'data', col: C.lime, side: '#7f9428', edge: '#5d6d17', art: dataArt() + edge('Data', 'Hive, REST, Firebase', C.ink) },
  { id: 'domain', col: C.rose, side: '#b03d6e', edge: '#84254e', art: domainArt() + edge('Domain', 'pure Dart rules', C.ink) },
  { id: 'state', col: C.coral, side: '#b0301e', edge: '#7f1c0e', art: blocArt() + edge('State', 'BLoC, Provider', C.ink) },
];

function phone() {
  const yAt = (i) => (1.5 - i) * GAP * cam.z;           // open position of layer i (0 = bottom)
  const closed = (i) => (1.5 - i) * 15 - yAt(i);         // nudge back to a solid phone
  let css = '', body = '';
  layers.forEach((l, i) => {
    css += `.L${i}{animation:o${i} ${LOOP}s cubic-bezier(.7,0,.2,1) infinite}@keyframes o${i}{0%,5%,97%,100%{transform:translateY(${f(closed(i))}px)}${14 + i * 1.5}%,${88 - i}%{transform:none}}`;
    body += `<g transform="translate(0 ${f(yAt(i))})"><g class="L${i}">${extrude(l.col, l.side, l.edge, 13)}${onPlate(l.art)}</g></g>`;
    // beams of data rising to the next layer
    const c = cam.pt(W / 2 - R, -H / 2 + R), ex = c[0] + R - 4;
    body += `<g transform="translate(0 ${f(yAt(i))})" class="beam">${[[ex, c[1]], [-ex, -c[1]]].map(([x, y], k) => `<path d="M${f(x)} ${f(y)}v${f(-GAP * cam.z + 15)}" class="g"/><path d="M${f(x)} ${f(y)}v${f(-GAP * cam.z + 15)}" class="b" style="animation-delay:${(-k * .8 - i * .55).toFixed(2)}s"/>`).join('')}</g>`;
  });
  const screens = [pay(), loan(), invest()];
  body += `<g transform="translate(0 ${f(yAt(3))})"><g class="L3">${extrude('#0c0415', '#5b3a78', '#2c1440', 17)}
    ${onPlate(`<g clip-path="url(#scr)">${screens.map((s, i) => `<g class="S${i}">${s}</g>`).join('')}<rect class="glare" x="-60" y="-420" width="90" height="840" fill="url(#gl)" transform="rotate(24)"/></g>${rr(-34, -238, 68, 17, 8.5, 'fill="#0c0415"')}`)}
    ${onPlate([0, 1].map((k) => plate(`fill="none" stroke="${C.paper}" stroke-width="3" class="ring" style="animation-delay:${k * .18}s"`)).join(''))}</g></g>`;
  css += `.L3{animation:o3 ${LOOP}s cubic-bezier(.7,0,.2,1) infinite}@keyframes o3{0%,5%,97%,100%{transform:translateY(${f(closed(3))}px)}18%,85%{transform:none}}
  .S1,.S2{opacity:0}.S0{animation:s0 ${LOOP}s infinite}.S1{animation:s1 ${LOOP}s infinite}.S2{animation:s2 ${LOOP}s infinite}
  @keyframes s0{0%,33%{opacity:1}34.5%,98.5%{opacity:0}100%{opacity:1}}@keyframes s1{0%,33%{opacity:0}34.5%,66%{opacity:1}67.5%,100%{opacity:0}}@keyframes s2{0%,66%{opacity:0}67.5%,98.5%{opacity:1}100%{opacity:0}}
  .ring{opacity:0;transform-box:fill-box;transform-origin:center;animation:ring ${LOOP / 3}s ease-out infinite}@keyframes ring{0%{opacity:.9;transform:scale(1)}26%,100%{opacity:0;transform:scale(1.42)}}
  .draw{stroke-dasharray:100;animation:draw ${LOOP}s ease-out infinite}@keyframes draw{0%,67%{stroke-dashoffset:100}80%,100%{stroke-dashoffset:0}}
  .pin{animation:pin ${LOOP}s infinite}${[0, 1, 2, 3].map((i) => `.p${i}{animation-name:pin${i}}@keyframes pin${i}{0%,${10 + i * 3}%{opacity:.2}${11 + i * 3}%,100%{opacity:1}}`).join('')}
  .glare{animation:glare ${LOOP / 2}s ease-in-out infinite}@keyframes glare{0%,30%{transform:rotate(24deg) translateX(-330px)}75%,100%{transform:rotate(24deg) translateX(360px)}}
  .g{stroke:${C.paper};stroke-width:2;stroke-dasharray:2 7;opacity:.55}.b{fill:none;stroke:${C.paper};stroke-width:7;stroke-linecap:round;stroke-dasharray:14 200;animation:up 1.7s linear infinite}@keyframes up{from{stroke-dashoffset:14}to{stroke-dashoffset:-110}}
  .beam{animation:beam ${LOOP}s infinite}@keyframes beam{0%,13%,87%,100%{opacity:0}20%,82%{opacity:1}}
  .bob{animation:bob 6s ease-in-out infinite alternate}@keyframes bob{from{transform:translateY(-9px)}to{transform:translateY(9px)}}`;
  return { css, body: `<g class="bob">${body}</g>` };
}

function name(x, y, size, lead) {
  const rows = ['Vaseem', 'Anwar']; let s = '', css = '', n = 0;
  rows.forEach((t, r) => layout(t, { font: 'display', size, x, y: y + r * lead }).glyphs.forEach((g) => {
    s += `<path d="${g.d}" class="ch" style="animation-delay:${(n++ * .055).toFixed(3)}s"/>`;
  }));
  css = `.ch{animation:ch .9s cubic-bezier(.2,1.3,.4,1) backwards}@keyframes ch{from{transform:translateY(46px);opacity:0}to{transform:none;opacity:1}}
  .sheen{animation:sheen 8s ease-in-out infinite}@keyframes sheen{0%,35%{transform:translateX(-900px)}85%,100%{transform:translateX(1100px)}}`;
  const all = rows.map((t, r) => layout(t, { font: 'display', size, x, y: y + r * lead }).d).join('');
  return { css, s: `<g fill="${C.paper}">${s}</g><g clip-path="url(#nm)"><rect class="sheen" x="${x}" y="${y - size}" width="330" height="${size + lead + 60}" fill="url(#sh)"/></g>`, defs: `<clipPath id="nm"><path d="${all}"/></clipPath><linearGradient id="sh"><stop stop-color="${C.marigold}" stop-opacity="0"/><stop offset=".3" stop-color="${C.marigold}"/><stop offset=".55" stop-color="${C.coral}"/><stop offset=".8" stop-color="${C.lilac}"/><stop offset="1" stop-color="${C.lilac}" stop-opacity="0"/></linearGradient>` };
}

function hero({ w, h, ph, nm, copy, ro, fade = '' }) {
  const p = phone(), n = name(...nm);
  const A = ring({ r: 268, petals: 24, amp: 46, lines: 9, lobes: 12 }) + ring({ r: 520, petals: 40, amp: 44, lines: 7, lobes: 20 });
  const B = ring({ r: 392, petals: 16, amp: 74, lines: 11, lobes: 8 }) + ring({ r: 640, petals: 36, amp: 60, lines: 6, lobes: 12 });
  const per = 160;
  const css = `${p.css}${n.css}.ra{animation:spin 160s linear infinite}.rb{animation:spin 220s linear infinite reverse}@keyframes spin{to{transform:rotate(360deg)}}
  .br{animation:slide 14s linear infinite}@keyframes slide{to{transform:translateX(-${per}px)}}
  .cn{animation:cn 7s ease-in-out infinite alternate}@keyframes cn{from{transform:translateY(-14px) rotate(-8deg)}to{transform:translateY(14px) rotate(8deg)}}`;
  const defs = `${n.defs}<linearGradient id="fade" ${fade}><stop stop-color="${C.ink}" stop-opacity=".94"/><stop offset=".34" stop-color="${C.ink}" stop-opacity=".6"/><stop offset=".6" stop-color="${C.ink}" stop-opacity="0"/></linearGradient><clipPath id="scr">${rr(-116, -246, 232, 492, 28)}</clipPath>
  <linearGradient id="gl"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="${ph[0]}" cy="${ph[1]}" r="${Math.max(w, h) * .72}"><stop stop-color="#6b2a78"/><stop offset=".45" stop-color="${C.plum}"/><stop offset="1" stop-color="${C.ink}"/></radialGradient>
  <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${C.marigold}"/><stop offset=".5" stop-color="${C.coral}"/><stop offset="1" stop-color="${C.lilac}"/></linearGradient>
  <linearGradient id="g2" x1="0" y1="1" x2="1" y2="0"><stop stop-color="${C.sky}"/><stop offset="1" stop-color="${C.lilac}"/></linearGradient>`;
  const body = `<rect width="${w}" height="${h}" fill="url(#bg)"/>
  <g transform="translate(${ph[0]} ${ph[1]}) scale(${ro})" fill="none"><path class="rb" d="${B}" stroke="url(#g2)" stroke-width="1.1" opacity=".6"/><path class="ra" d="${A}" stroke="url(#g1)" stroke-width="1.2" opacity=".8"/></g>
  <rect width="${w}" height="${h}" fill="url(#fade)"/><g class="br" fill="none" stroke="url(#g1)" stroke-width="1.1" opacity=".75"><path d="${braid({ w: w + per * 2, period: per, amp: 24, lines: 9, y: h - 34 })}"/></g>
  <g transform="translate(${ph[0]} ${ph[1]}) scale(${ph[2]})">${p.body}</g>${n.s}${copy}`;
  return svg({ w, h, title: 'Vaseem Anwar, senior Flutter engineer. I build the apps people pay, borrow and invest with.', css, defs, body });
}

const lines = (rows, x, y, size, lead, font = 'text', fill = C.paper) => rows.map((t, i) => T(t, { font, size, x, y: y + i * lead, fill })).join('');
save('hero.svg', hero({ w: 1200, h: 700, ph: [882, 345, .93], ro: 1, nm: [56, 226, 176, 158],
  copy: T('Senior Flutter engineer', { font: 'bold', size: 40, x: 62, y: 456, fill: C.marigold }) + lines(['I build the apps people', 'pay, borrow and invest with.'], 62, 506, 34, 43) }));
save('hero-mobile.svg', hero({ w: 720, h: 1180, ph: [360, 800, 1], ro: .92, fade: 'x2="0" y2="1"', nm: [44, 200, 172, 154],
  copy: T('Senior Flutter engineer', { font: 'bold', size: 46, x: 48, y: 424, fill: C.marigold }) }));
