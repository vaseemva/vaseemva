// Four open-source projects, each a little banknote with a looping scene of what the app does.
import { C, T, rr, circ, tick, svg, save, f, ring, braid, smooth, layout } from './lib.mjs';
const W = 620, H = 440, K = C.ink;
const base = `.r{animation:r 90s linear infinite}@keyframes r{to{transform:rotate(360deg)}}.v{transform-box:fill-box;transform-origin:center}.bo{transform-box:fill-box;transform-origin:50% 100%}`;

function note({ file, col, line, name, rows, stack, css, scene, defs = '', cx = 430, cy = 150 }) {
  const body = `<rect width="${W}" height="${H}" fill="${col}"/><g transform="translate(${cx} ${cy})" fill="none" stroke="${line}" stroke-width="1.2"><path class="r" d="${ring({ r: 150, petals: 18, amp: 36, lines: 9, lobes: 9 })}${ring({ r: 258, petals: 26, amp: 40, lines: 8, lobes: 13 })}"/></g>
  <rect y="262" width="${W}" height="${H - 262}" fill="${K}"/>${scene}
  ${T(name, { font: 'display', size: 50, x: 30, y: 318, fill: C.paper })}${rows.map((t, i) => T(t, { size: 25, x: 31, y: 354 + i * 31, fill: C.paper })).join('')}${T(stack, { font: 'bold', size: 22, x: 31, y: 418, fill: col })}`;
  save(file, svg({ w: W, h: H, r: 24, title: `${name}. ${rows.join(' ')} Built with ${stack}.`, css: base + css, defs, body }));
}

// FlutterGram: messages land, hearts float
const bub = (x, y, w, me, i) => `<g class="m m${i}">${rr(x, y, w, 46, 20, `fill="${me ? K : C.paper}"`)}${rr(x + 18, y + 19, w - 36, 8, 4, `fill="${me ? C.rose : K}" opacity=".85"`)}</g>`;
const heart = (x, y, s, col, cls) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" d="M0 10C-26-10-14-30 0-16C14-30 26-10 0 10Z" fill="${col}"/></g>`;
note({ file: 'project-fluttergram.svg', col: C.rose, line: '#c23c74', name: 'FlutterGram', rows: ['A social app for Flutter developers: posts,', 'chat, and ticketed events.'], stack: 'Flutter, Firebase, Provider, Razorpay',
  css: `.m{transform-box:fill-box;transform-origin:0 100%;animation:9s cubic-bezier(.2,1.5,.4,1) infinite}${[0, 1, 2, 3].map((i) => `.m${i}{animation:m${i} 9s infinite}@keyframes m${i}{0%,${4 + i * 11}%{opacity:0;transform:scale(.5)}${8 + i * 11}%,94%{opacity:1;transform:none}100%{opacity:0;transform:none}}`).join('')}.fl{opacity:0;animation:fl 3.6s ease-out infinite}.f2{animation-delay:-1.2s}.f3{animation-delay:-2.4s}@keyframes fl{0%{opacity:0;transform:translateY(24px) scale(.4)}25%{opacity:1}100%{opacity:0;transform:translateY(-92px) scale(1.15)}}.bt{animation:bt 1.2s ease-in-out infinite}@keyframes bt{0%,45%,100%{transform:none}20%{transform:scale(1.18)}}`,
  scene: `${bub(42, 26, 190, 0, 0)}${bub(108, 82, 210, 1, 1)}${bub(42, 138, 160, 0, 2)}${bub(148, 194, 170, 1, 3)}
  <g transform="rotate(5 470 130)">${rr(372, 30, 196, 212, 24, `fill="${C.paper}"`)}${rr(386, 44, 168, 134, 14, `fill="${C.lilac}"`)}${circ(512, 82, 18, `fill="${C.marigold}"`)}<path d="M386 178v-34l46-42l36 34l26-20l60 50v0a12 12 0 0 1-12 12z" fill="${K}"/>${heart(410, 214, 1, C.coral, 'bt')}${rr(440, 202, 88, 9, 4.5, `fill="${K}"`)}${rr(440, 219, 54, 8, 4, `fill="${K}" opacity=".4"`)}</g>
  ${heart(352, 200, 1.5, K, 'fl')}${heart(350, 190, 1.2, C.paper, 'fl f2')}${heart(356, 200, 1, C.coral, 'fl f3')}` });

// My Wallet: donut and bars redraw
const arc = (r, off, len, col, i) => `<circle r="${r}" fill="none" stroke="${col}" stroke-width="36" pathLength="100" stroke-dasharray="${len} 200" transform="rotate(${off * 3.6 - 90})" class="a a${i}" style="--l:${len}"/>`;
note({ file: 'project-my-wallet.svg', col: C.lime, line: '#8aa52c', name: 'My Wallet', rows: ['Track income and expenses, see where', 'it goes in charts. Works offline.'], stack: 'Flutter, Hive, fl_chart',
  css: `${[0, 1, 2, 3].map((i) => `.a${i}{animation:a${i} 8s cubic-bezier(.6,0,.2,1) infinite}@keyframes a${i}{0%,${3 + i * 7}%{stroke-dasharray:0 200;opacity:0}${4 + i * 7}%{opacity:1}${14 + i * 7}%,92%{stroke-dasharray:var(--l) 200;opacity:1}100%{stroke-dasharray:var(--l) 200;opacity:0}}`).join('')}.ba{transform-box:fill-box;transform-origin:50% 100%;animation:ba 4s ease-in-out infinite alternate}@keyframes ba{from{transform:scaleY(.42)}to{transform:none}}.co{animation:co 2.4s cubic-bezier(.5,0,.9,.6) infinite}@keyframes co{0%{transform:translateY(-120px);opacity:1}72%{transform:translateY(0);opacity:1}76%,100%{transform:translateY(0);opacity:0}}`,
  scene: `<g transform="translate(166 134)">${circ(0, 0, 80, `fill="none" stroke="#a5bf43" stroke-width="36"`)}${arc(80, 0, 38, K, 0)}${arc(80, 38, 26, C.coral, 1)}${arc(80, 64, 21, C.lilac, 2)}${arc(80, 85, 15, C.paper, 3)}${T('₹', { font: 'bold', size: 62, x: 0, y: 22, anchor: 'middle', fill: K })}</g>
  ${[96, 150, 118, 186, 140].map((h, i) => rr(326 + i * 52, 262 - h, 38, h + 20, 10, `fill="${[K, C.coral, K, C.lilac, K][i]}" class="ba" style="animation-delay:${-i * .8}s"`)).join('')}<path d="M0 262h620v-1H0z" fill="${K}"/><rect y="262" width="${W}" height="24" fill="${K}"/>` });

// Netflix UI: poster rails slide
const poster = (x, y, i) => { const a = [C.coral, C.marigold, C.sky, C.lilac, C.rose, C.lime][i % 6], q = i % 3; return `<g transform="translate(${x} ${y})">${rr(0, 0, 86, 118, 10, `fill="${a}"`)}${q === 0 ? `${circ(43, 48, 22, `fill="${K}"`)}<path d="M8 110q35-52 70 0z" fill="${K}"/>` : q === 1 ? `<path d="M0 84l26-34l20 24l16-18l24 28v24a10 10 0 0 1-10 10H10A10 10 0 0 1 0 108z" fill="${K}"/>${circ(62, 28, 11, `fill="${C.paper}"`)}` : `<path d="M43 18l9 24h25l-20 15l8 25l-22-15l-22 15l8-25L9 42h25z" fill="${K}"/>`}</g>`; };
const rail = (y, o, cls) => `<g class="${cls}">${Array.from({ length: 13 }, (_, i) => poster(i * 98 - 40, y, (i + o) % 6)).join('')}</g>`;
note({ file: 'project-netflix-ui.svg', col: C.coral, line: '#b52b19', name: 'Netflix UI', rows: ['The streaming home, search, downloads', 'and Fast Laughs feed, rebuilt in Flutter.'], stack: 'Flutter, video_player',
  css: `.ra{animation:ra 22s linear infinite}.rb{animation:ra 30s linear infinite reverse}@keyframes ra{to{transform:translateX(-588px)}}.pl{animation:pl 2.4s ease-in-out infinite}@keyframes pl{50%{transform:scale(1.1)}}`,
  scene: `<rect width="${W}" height="262" fill="${C.plum}"/><g transform="rotate(-7 310 130)"><g>${rail(-22, 0, 'ra')}${rail(106, 3, 'rb')}${rail(234, 1, 'ra')}</g></g><g class="v pl">${circ(310, 130, 50, `fill="${C.paper}"`)}<path d="M294 104l42 26l-42 26z" fill="${K}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g><rect y="262" width="${W}" height="${H - 262}" fill="${K}"/>` });

// Voice Assistant: speech turns into a picture
const NB = 13;
note({ file: 'project-voice-assistant.svg', col: C.lilac, line: '#7d5cd6', name: 'Voice Assistant', rows: ['Speak, and it answers with GPT or paints', 'a picture with DALL·E, then talks back.'], stack: 'Flutter, OpenAI API, speech to text',
  css: `${Array.from({ length: NB }, (_, i) => `.q${i}{animation:q ${(.7 + ((i * 37) % 11) / 18).toFixed(2)}s ease-in-out ${-i * .13}s infinite alternate}`).join('')}@keyframes q{from{transform:scaleY(.22)}to{transform:none}}.wp{animation:wp 7s cubic-bezier(.6,0,.2,1) infinite}@keyframes wp{0%,12%{transform:translateX(-230px)}50%,90%{transform:none}100%{transform:translateX(230px)}}.dt{animation:dt 1.2s linear infinite}@keyframes dt{to{stroke-dashoffset:-24}}.sn{animation:sn 7s ease-in-out infinite}@keyframes sn{0%,30%{transform:translateY(46px)}70%,100%{transform:none}}`,
  defs: `<clipPath id="fr">${rr(382, 44, 196, 172, 14)}</clipPath><clipPath id="wi"><rect x="382" y="44" width="230" height="172" class="wp"/></clipPath>`,
  scene: `${Array.from({ length: NB }, (_, i) => { const h = 36 + 116 * Math.pow(Math.sin(((i + 1) / (NB + 1)) * Math.PI), 1.3); return rr(40 + i * 20, 130 - h / 2, 11, h, 5.5, `fill="${K}" class="v q${i}"`); }).join('')}
  <path d="M308 130h58" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 11" class="dt"/>
  <g transform="rotate(3 480 130)">${rr(368, 30, 224, 200, 22, `fill="${K}"`)}${rr(382, 44, 196, 172, 14, `fill="#4b2f7a"`)}<g clip-path="url(#fr)"><g clip-path="url(#wi)"><rect x="382" y="44" width="196" height="172" fill="${C.sky}"/><g class="sn">${circ(520, 92, 26, `fill="${C.marigold}"`)}</g><path d="M382 170l56-66l44 48l30-30l66 60v40H382z" fill="${C.rose}"/><path d="M382 190q50-30 98-6t98-8v44H382z" fill="${C.lime}"/></g></g></g>` });
