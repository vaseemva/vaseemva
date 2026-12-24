// Career as a bank passbook, printed line by line.
import { C, T, rr, circ, svg, save, f, ring, width, layout } from './lib.mjs';
const LOOP = 20, INK = '#2b1266', RED = '#d0321c';
const ROWS = [
  ['2019–22', 'University of Calicut', 'BA English Literature'],
  ['2019–22', 'NCPUL', 'Diploma in Functional Arabic'],
  ['2022–23', 'Brototype, Calicut', 'Mobile development with Flutter'],
  ['2023–25', 'Neurealm (formerly GAVS)', 'ABCD app: stocks, funds, insurance, UPI'],
  ['2025–now', 'Novac Technology Solutions', 'Leading mobile on a loan origination app'],
];
function book({ w, h, mobile }) {
  const y0 = mobile ? 330 : 262, rh = mobile ? 156 : 74, L = 48, Rr = w - 48;
  let css = '', body = '', defs = '';
  const slot = 9; // % of loop per row
  ROWS.forEach((r, i) => {
    const y = y0 + i * rh, a = 3 + i * slot, b = a + slot * .82;
    const p = (font, s, x, yy) => layout(s, { font, size: font === 'print' ? (mobile ? 40 : 31) : mobile ? 33 : 27, x, y: yy }).d;
    const d = mobile ? p('print', r[0], L, y + 50) + p('bold', r[1], L + 206, y + 48) + p('text', r[2], L, y + 106)
      : p('print', r[0], L + 8, y + 48) + p('bold', r[1], 236, y + 47) + p('text', r[2], 622, y + 47);
    defs += `<clipPath id="r${i}"><rect x="0" y="${y}" width="${w}" height="${rh}" class="w w${i}"/></clipPath>`;
    css += `.w${i}{animation-name:w${i}}@keyframes w${i}{0%,${f(a)}%{transform:scaleX(0)}${f(b)}%,97%{transform:scaleX(1)}100%{transform:scaleX(1)}}`;
    body += `${i % 2 ? '' : `<rect x="${L - 16}" y="${y}" width="${Rr - L + 32}" height="${rh}" fill="#f6dfae" opacity=".7"/>`}<path d="${d}" fill="${INK}" opacity=".5"/><path d="${d}" fill="${i === 4 ? RED : INK}" clip-path="url(#r${i})"/>`;
  });
  css += `.w{transform-origin:0 0;animation-duration:${LOOP}s;animation-timing-function:linear;animation-iteration-count:infinite}.hd{animation:hd ${LOOP}s linear infinite}@keyframes hd{0%,2.9%{transform:translate(-160px,${y0}px)}`;
  ROWS.forEach((r, i) => { const a = 3 + i * slot, b = a + slot * .82, y = y0 + i * rh; css += `${f(a)}%{transform:translate(0px,${y}px)}${f(b)}%{transform:translate(${w}px,${y}px)}`; if (i < 4) css += `${f(b + .1)}%{transform:translate(${w + 60}px,${y}px)}${f(a + slot - .1)}%{transform:translate(-60px,${y + rh}px)}`; });
  css += `${f(3 + 5 * slot)}%,100%{transform:translate(${w + 160}px,${y0 + 4 * rh}px)}}
  .st{transform-box:fill-box;transform-origin:center;animation:st ${LOOP}s infinite}@keyframes st{0%,50%{opacity:0;transform:scale(2.6)}51.6%{opacity:1;transform:scale(.94)}52.6%,97%{opacity:1;transform:none}100%{opacity:0;transform:none}}
  .sk{animation:sk ${LOOP}s infinite}@keyframes sk{0%,51.5%,53.4%,100%{transform:none}51.9%{transform:translate(4px,5px)}52.4%{transform:translate(-3px,-2px)}52.9%{transform:translate(2px,1px)}}
  .ro{animation:ro 120s linear infinite}@keyframes ro{to{transform:rotate(360deg)}}`;
  const sx = mobile ? 612 : 1040, sy = mobile ? 246 : 128;
  const art = `<rect width="${w}" height="${h}" fill="${C.paper}"/><g transform="translate(${sx} ${sy})" fill="none" stroke="#e8a63a" stroke-width="1.1" opacity=".7"><path class="ro" d="${ring({ r: 170, petals: 20, amp: 34, lines: 9, lobes: 10 })}${ring({ r: 262, petals: 28, amp: 34, lines: 8, lobes: 14 })}"/></g>
  ${T('Passbook', { font: 'display', size: mobile ? 104 : 92, x: L, y: mobile ? 134 : 124, fill: INK })}${T('Account of Vaseem Anwar, Chennai', { size: mobile ? 32 : 28, x: L + 4, y: mobile ? 186 : 172, fill: INK })}
  ${mobile ? T('Date and particulars', { font: 'bold', size: 30, x: L, y: y0 - 18, fill: RED }) : [['Date', L + 8], ['Particulars', 236], ['Credited', 622]].map(([t, x]) => T(t, { font: 'bold', size: 24, x, y: y0 - 16, fill: RED })).join('')}
  <path d="M${L - 16} ${y0}H${Rr + 16}M${L - 16} ${y0 + 5 * rh}H${Rr + 16}${mobile ? '' : `M212 ${y0 - 44}V${y0 + 5 * rh}M598 ${y0 - 44}V${y0 + 5 * rh}`}" stroke="${RED}" stroke-width="2" opacity=".55"/>${body}
  <g class="hd"><rect x="-52" y="4" width="78" height="${mobile ? 128 : rh - 8}" rx="10" fill="${C.ink}"/><rect x="-60" y="${mobile ? 24 : 16}" width="94" height="12" rx="6" fill="${C.coral}"/><rect x="-32" y="${mobile ? 120 : rh - 12}" width="38" height="12" rx="3" fill="${C.marigold}"/></g>
  <g transform="translate(${sx} ${sy}) rotate(-11) scale(${mobile ? 0.86 : 1})"><g class="st" fill="none" stroke="${RED}">${circ(0, 0, 92, 'stroke-width="7"')}${circ(0, 0, 78, 'stroke-width="2.5"')}${T('Senior', { font: 'display', size: 47, x: 0, y: 6, anchor: 'middle', fill: RED, attr: 'stroke="none"' })}${T('since Oct 2025', { font: 'bold', size: 19, x: 0, y: 34, anchor: 'middle', fill: RED, attr: 'stroke="none"' })}</g></g>`;
  return svg({ w, h, css, defs, title: 'Career passbook. ' + ROWS.map((r) => r.join(', ')).join('. '), body: `<g class="sk">${art}</g>` });
}
save('passbook.svg', book({ w: 1200, h: 660 }));
save('passbook-mobile.svg', book({ w: 720, h: 1140, mobile: true }));
