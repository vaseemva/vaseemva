// The full toolkit on two moving tapes.
import { C, T, width, rr, svg, save } from './lib.mjs';
const A = [['Flutter', C.sky], ['Dart', C.sky], ['BLoC', C.coral], ['Provider', C.coral], ['GetX', C.coral], ['Clean Architecture', C.rose], ['REST APIs', C.lime], ['Hive', C.lime], ['SQFlite', C.lime], ['SQL', C.lime]];
const B = [['Firebase', C.marigold], ['Firestore', C.marigold], ['FCM', C.marigold], ['Razorpay', C.lilac], ['CleverTap', C.lilac], ['Mixpanel', C.lilac], ['Google Maps', C.lilac], ['OpenAI API', C.lilac], ['Figma', C.rose], ['Git', C.rose]];
const tape = (items, y, size, h) => { let x = 0, s = ''; for (const [t, c] of items) { const w = width(t, { font: 'display', size }) + size * 1.1; s += rr(x, y, w, h, h / 2, `fill="${c}"`) + T(t, { font: 'display', size, x: x + size * .55, y: y + h / 2 + size * .33, fill: C.ink }); x += w + 14; } return [s, x]; };
function ticker(w, size, h) {
  const g = 16, H = h * 2 + g * 3, make = (it, y, cls) => { const [s, L] = tape(it, y, size, h), n = Math.ceil(w / L) + 1; return [`<g class="${cls}">${Array.from({ length: n }, (_, i) => `<g transform="translate(${i * L} 0)">${s}</g>`).join('')}</g>`, L]; };
  const [a, la] = make(A, g, 'a'), [b, lb] = make(B, g * 2 + h, 'b');
  return svg({ w, h: H, r: 24, title: 'Toolkit: ' + [...A, ...B].map((x) => x[0]).join(', '), css: `.a{animation:a 38s linear infinite}@keyframes a{to{transform:translateX(-${la}px)}}.b{animation:b 38s linear infinite}@keyframes b{from{transform:translateX(-${lb}px)}to{transform:none}}`, body: `<rect width="${w}" height="${H}" fill="${C.ink}"/>${a}${b}` });
}
save('toolkit.svg', ticker(1200, 38, 66));
save('toolkit-mobile.svg', ticker(720, 48, 84));
// Link buttons
for (const [file, t, c] of [['link-portfolio.svg', 'Portfolio', C.marigold], ['link-linkedin.svg', 'LinkedIn', C.sky], ['link-resume.svg', 'Résumé', C.rose]]) {
  const w = 270, h = 76;
  save(file, svg({ w, h, r: 38, title: t, css: `.s{animation:s 5s ease-in-out infinite}@keyframes s{0%,55%{transform:translateX(-140px)}85%,100%{transform:translateX(330px)}}.k{animation:k 1.6s ease-in-out infinite}@keyframes k{50%{transform:translateX(6px)}}`,
    body: `<rect width="${w}" height="${h}" fill="${c}"/><path class="s" d="M30-10h50l-34 96H-4z" fill="#fff" opacity=".45"/>${T(t, { font: 'display', size: 36, x: w / 2 - 14, y: 50, anchor: 'middle', fill: C.ink })}<path class="k" d="M${w - 52} 28l11 11l-11 11" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` }));
}
