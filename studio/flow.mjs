// "What happens when you tap Pay": a coin runs through a real Flutter payment path.
import { C, T, rr, circ, tick, coin, svg, save, f, braid } from './lib.mjs';
const LOOP = 11, GO = 7, BACK = 86; // % of the loop when the coin leaves and gets home

/** Polyline with rounded corners -> path string + evenly sampled points. */
function road(pts, r) {
  let d = `M${pts[0]}`, dense = [pts[0]];
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), at = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const seg = (a, b) => { const n = Math.max(1, Math.round(len(a, b) / 6)); for (let i = 1; i <= n; i++) dense.push(at(a, b, i / n)); };
  let cur = pts[0];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], a = at(p, pts[i - 1], Math.min(r, len(p, pts[i - 1]) / 2) / len(p, pts[i - 1])), b = at(p, pts[i + 1], Math.min(r, len(p, pts[i + 1]) / 2) / len(p, pts[i + 1]));
    d += `L${a.map(f)}Q${p} ${b.map(f)}`; seg(cur, a);
    for (let k = 1; k <= 8; k++) { const t = k / 8; dense.push(at(at(a, p, t), at(p, b, t), t)); } cur = b;
  }
  const z = pts[pts.length - 1]; d += `L${z}`; seg(cur, z);
  const cum = [0]; for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + len(dense[i - 1], dense[i]));
  const L = cum[cum.length - 1];
  const pos = (t) => { const s = t * L; let i = cum.findIndex((c) => c >= s); return dense[Math.max(0, i)]; };
  const near = (q) => { let b = 0, bd = 1e9; dense.forEach((p, i) => { const e = len(p, q); if (e < bd) { bd = e; b = i; } }); return cum[b] / L; };
  return { d, pos, near };
}

const NODES = [['Flutter', 'button tapped'], ['BLoC', 'event comes in'], ['Use case', 'rules checked'], ['Repository', 'picks the source'], ['Razorpay', 'UPI payment'], ['Hive', 'saved offline'], ['Mixpanel', 'journey tracked'], ['BLoC', 'new state out']];
const COL = [C.paper, C.coral, C.rose, C.lime, C.marigold, C.lime, C.lilac, C.coral];

function flow({ w, h, head, phone, nodes, nw, nh, path, ts = 30, ss = 21 }) {
  const rd = road(path, 34), N = 64;
  const when = (t) => GO + (BACK - GO) * t;
  let css = `.c{animation:go ${LOOP}s linear infinite}@keyframes go{0%{transform:translate(${rd.pos(0).map((v) => f(v) + 'px')});opacity:0}${GO - 1}%{opacity:0}`;
  for (let i = 0; i <= N; i++) css += `${f(when(i / N))}%{transform:translate(${rd.pos(i / N).map((v) => f(v) + 'px')});opacity:1}`;
  css += `${BACK + 2}%,100%{transform:translate(${rd.pos(1).map((v) => f(v) + 'px')});opacity:0}}
  .tr{stroke-dasharray:100 101;animation:tr ${LOOP}s linear infinite}@keyframes tr{0%,${GO}%{stroke-dashoffset:100}${BACK}%,97%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
  .n{transform-box:fill-box;transform-origin:center}
  .ok{animation:ok ${LOOP}s infinite}@keyframes ok{0%,${BACK}%{opacity:0;transform:translateY(500px)}${BACK + 2.5}%,98%{opacity:1;transform:none}100%{opacity:0;transform:none}}
  .press{transform-box:fill-box;transform-origin:center;animation:press ${LOOP}s infinite}@keyframes press{0%,2%,8%,100%{transform:none}4.5%{transform:scale(.9)}}
  .rip{transform-box:fill-box;transform-origin:center;opacity:0;animation:rip ${LOOP}s ease-out infinite}@keyframes rip{0%,3%{transform:scale(.2);opacity:.9}13%,100%{transform:scale(2.6);opacity:0}}
  .tk{stroke-dasharray:100;animation:tk ${LOOP}s infinite}@keyframes tk{0%,${BACK + 2}%{stroke-dashoffset:100}${BACK + 6}%,100%{stroke-dashoffset:0}}
  .br{animation:br 16s linear infinite}@keyframes br{to{transform:translateX(-180px)}}`;
  let ns = '';
  nodes.forEach((n, i) => {
    const t = when(rd.near(n));
    css += `.n${i}{animation:n${i} ${LOOP}s infinite}@keyframes n${i}{0%,${f(t - 2)}%,${f(t + 6)}%,100%{transform:none}${f(t)}%{transform:scale(1.13)}}.h${i}{animation:h${i} ${LOOP}s infinite}@keyframes h${i}{0%,${f(t - 1)}%{opacity:0}${f(t)}%,97%{opacity:1}100%{opacity:0}}`;
    const x = n[0] - nw / 2, y = n[1] - nh / 2, txt = (c, c2) => T(NODES[i][0], { font: 'bold', size: ts, x: n[0], y: n[1] - 2, anchor: 'middle', fill: c }) + T(NODES[i][1], { size: ss, x: n[0], y: n[1] + ss + 5, anchor: 'middle', fill: c2 });
    ns += `<g class="n n${i}">${rr(x, y, nw, nh, 22, `fill="${C.ink}"`)}${txt(C.paper, '#d9c8ea')}<g class="h${i}">${rr(x, y, nw, nh, 22, `fill="${COL[i]}" stroke="${C.ink}" stroke-width="4"`)}${txt(C.ink, C.ink)}</g></g>`;
  });
  const [px, py, ps] = phone;
  const ph = `<g transform="translate(${px} ${py}) scale(${ps})">${rr(-8, -8, 256, 496, 44, `fill="${C.ink}"`)}<g clip-path="url(#ps)">${rr(0, 0, 240, 480, 36, `fill="${C.paper}"`)}
    ${T('Electricity bill', { size: 23, x: 120, y: 92, anchor: 'middle', fill: C.ink })}${T('₹1,240', { font: 'display', size: 64, x: 120, y: 156, anchor: 'middle', fill: C.ink })}
    ${[0, 1, 2].map((i) => `${rr(20, 194 + i * 56, 200, 44, 14, `fill="${i ? '#f2dfba' : C.lilac}"`)}${T(['UPI', 'Card', 'Net banking'][i], { font: 'bold', size: 21, x: 38, y: 223 + i * 56, fill: C.ink })}${circ(198, 216 + i * 56, 8, `fill="${i ? 'none' : C.ink}" stroke="${C.ink}" stroke-width="3"`)}`).join('')}
    <g class="press">${rr(20, 392, 200, 62, 31, `fill="${C.coral}"`)}${T('Pay', { font: 'bold', size: 32, x: 120, y: 433, anchor: 'middle', fill: C.ink })}</g>
    <g class="ok">${rr(0, 0, 240, 480, 0, `fill="${C.lime}"`)}${circ(120, 190, 62, `fill="${C.ink}"`)}<path d="M94 192l18 18l34 -38" fill="none" stroke="${C.lime}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" pathLength="100" class="tk"/>${T('Paid', { font: 'display', size: 66, x: 120, y: 330, anchor: 'middle', fill: C.ink })}${T('Receipt saved offline', { size: 21, x: 120, y: 368, anchor: 'middle', fill: C.ink })}</g></g>
    ${rr(84, 14, 72, 18, 9, `fill="${C.ink}"`)}${circ(120, 423, 36, `fill="none" stroke="${C.ink}" stroke-width="5" class="rip"`)}</g>`;
  const body = `<rect width="${w}" height="${h}" fill="${C.sky}"/><g class="br" fill="none" stroke="#0b7ea6" stroke-width="1.2" opacity=".55"><path d="${braid({ w: w + 360, period: 180, amp: 40, lines: 10, y: h - 26 })}"/></g>
  ${head}<path d="${rd.d}" fill="none" stroke="#0f86b0" stroke-width="16" stroke-linecap="round"/><path d="${rd.d}" fill="none" stroke="${C.paper}" stroke-width="16" stroke-linecap="round" pathLength="100" class="tr"/>${ph}${ns}<g class="c">${coin(0, 0, 25)}</g>`;
  return svg({ w, h, title: 'What happens when you tap Pay: Flutter, BLoC, use case, repository, Razorpay UPI, Hive, Mixpanel, then a new state back to the screen.', css, defs: `<clipPath id="ps">${rr(0, 0, 240, 480, 36)}</clipPath>`, body });
}
const X = [452, 656, 860, 1064], Y1 = 286, Y2 = 462;
save('tap-pay.svg', flow({ w: 1200, h: 620, nw: 178, nh: 92, phone: [66, 66, 1],
  head: T('What happens', { font: 'display', size: 68, x: 362, y: 112, fill: C.ink }) + T('when you tap Pay', { font: 'display', size: 68, x: 362, y: 184, fill: C.ink }),
  nodes: [...X.map((x) => [x, Y1]), ...X.slice().reverse().map((x) => [x, Y2])],
  path: [[262, Y1], [X[3], Y1], [X[3], Y2], [200, Y2]] }));
const mx = [204, 516], my = [816, 948, 1080, 1212];
save('tap-pay-mobile.svg', flow({ w: 720, h: 1310, nw: 288, nh: 104, ts: 38, ss: 27, phone: [240, 250, 1],
  head: T('What happens', { font: 'display', size: 84, x: 360, y: 108, anchor: 'middle', fill: C.ink }) + T('when you tap Pay', { font: 'display', size: 80, x: 360, y: 192, anchor: 'middle', fill: C.ink }),
  nodes: [[mx[0], my[0]], [mx[1], my[0]], [mx[1], my[1]], [mx[0], my[1]], [mx[0], my[2]], [mx[1], my[2]], [mx[1], my[3]], [mx[0], my[3]]],
  path: [[360, 673], [130, 673], [130, my[0]], [mx[1], my[0]], [mx[1], my[1]], [mx[0], my[1]], [mx[0], my[2]], [mx[1], my[2]], [mx[1], my[3]], [30, my[3]], [30, 560], [240, 560]] }));
