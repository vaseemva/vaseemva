// Coin city: the last year of GitHub contributions, one coin stack per day. Run daily by .github/workflows/art.yml.
// node live.mjs              -> real data from GitHub (needs GITHUB_TOKEN)
// node live.mjs data.json    -> same drawing from a saved response
import fs from 'node:fs';
import { C, T, rr, svg, save, f, width, braid } from './lib.mjs';
const USER = process.env.PROFILE_USER || 'vaseemva';

async function load() {
  if (process.argv[2]) return JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const token = process.env.GITHUB_TOKEN; if (!token) throw new Error('GITHUB_TOKEN is not set');
  const query = `query($u:String!){user(login:$u){createdAt
    contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionCount}}}}
    repositories(first:100,privacy:PUBLIC,isFork:false,ownerAffiliations:OWNER){totalCount nodes{primaryLanguage{name} languages(first:20){nodes{name}}}}}}`;
  const r = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'profile-art' }, body: JSON.stringify({ query, variables: { u: USER } }) });
  const j = await r.json(); if (!r.ok || j.errors || !j.data?.user) throw new Error('GitHub API: ' + JSON.stringify(j.errors || j.message || r.status));
  return j.data.user;
}

const user = await load();
const cal = user.contributionsCollection.contributionCalendar;
const days = cal.weeks.flatMap((w) => w.contributionDays);
const busiest = Math.max(0, ...days.map((d) => d.contributionCount));
const years = Math.floor((Date.now() - new Date(user.createdAt)) / 31557600000);
// Flutter generates C++, CMake and Swift runner files, and GitHub often counts those as the main language. If a repo has Dart, it is a Dart repo.
const langs = {}; for (const n of user.repositories.nodes) {
  const l = n.languages.nodes.some((x) => x.name === 'Dart') ? 'Dart' : n.primaryLanguage?.name;
  if (l) langs[l] = (langs[l] || 0) + 1;
}
const top = Object.entries(langs).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
const plural = (n, w) => (n === 1 ? w : w + 's');
const FACTS = [[cal.totalContributions, `yearly ${plural(cal.totalContributions, 'contribution')}`], [busiest, 'on my busiest day'], [user.repositories.totalCount, `public ${plural(user.repositories.totalCount, 'repo')}`], [years, `${plural(years, 'year')} on GitHub`]];
// The same numbers as plain data, for vaseemanwar.netlify.app to read.
fs.writeFileSync(new URL('../assets/activity.json', import.meta.url), JSON.stringify({
  from: days[0].date, to: days[days.length - 1].date, total: cal.totalContributions, repos: user.repositories.totalCount, since: +user.createdAt.slice(0, 4),
  languages: Object.fromEntries(top), days: days.filter((d) => d.contributionCount).map((d) => [d.date, d.contributionCount]),
}) + '\n');
const max = Math.max(1, ...days.map((d) => d.contributionCount));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function city({ w, h, weeks, ox, oy, sx, dx, dy, r, hi, mobile }) {
  const ry = r * .5, thick = Math.max(3.2, r * .46);
  const RAMP = [['#ffd27a', C.marigold, '#b86a00'], ['#ff9a80', C.coral, '#a82c18'], ['#ffb3d0', C.rose, '#a83c6b'], ['#d9caff', C.lilac, '#6b4bc4']]; // top, side, line
  let s = '', css = '';
  const use = cal.weeks.slice(-weeks);
  for (let wd = 0; wd < 7; wd++) use.forEach((wk, i) => {   // back row first
    const d = wk.contributionDays.find((q) => q.weekday === wd); if (!d) return;
    const x = ox + i * sx + (6 - wd) * dx, y = oy + wd * dy;
    if (!d.contributionCount) { s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r * .82)}" ry="${f(ry * .82)}" fill="#35194d"/>`; return; }
    const t = Math.sqrt(d.contributionCount / max), n = Math.max(1, Math.round((t * hi) / thick)), H = n * thick, [a, b, c] = RAMP[Math.min(3, Math.floor(t * 4))];
    let edges = ''; for (let k = 1; k < n; k++) edges += `M${f(x - r)} ${f(y - k * thick)}a${f(r)} ${f(ry)} 0 0 0 ${f(2 * r)} 0`;
    s += `<g class="k d${i}"><path d="M${f(x - r)} ${f(y - H)}V${f(y)}a${f(r)} ${f(ry)} 0 0 0 ${f(2 * r)} 0V${f(y - H)}z" fill="${b}"/>${edges ? `<path d="${edges}" fill="none" stroke="${c}" stroke-width="1"/>` : ''}<ellipse cx="${f(x)}" cy="${f(y - H)}" rx="${f(r)}" ry="${f(ry)}" fill="${a}" stroke="${c}" stroke-width=".8"/></g>`;
  });
  use.forEach((_, i) => (css += `.d${i}{animation-delay:${(i * .035).toFixed(2)}s,${(1.6 + i * .06).toFixed(2)}s}`));
  let months = '', last = -99;
  use.forEach((wk, i) => { const d = new Date(wk.contributionDays[0].date + 'T00:00:00Z'); if (d.getUTCDate() <= 7 && i - last > 2 && i < use.length - 1) { months += T(MON[d.getUTCMonth()], { size: mobile ? 26 : 20, x: ox + i * sx - r, y: oy + 6 * dy + (mobile ? 44 : 36), fill: C.dim }); last = i; } });
  css = `.k{transform-box:fill-box;transform-origin:50% 100%;animation:gr .9s cubic-bezier(.2,1.4,.4,1) backwards,wv 5.5s ease-in-out infinite}@keyframes gr{from{transform:scaleY(0)}}@keyframes wv{0%,16%,100%{translate:0 0}8%{translate:0 -9px}}.br{animation:br 18s linear infinite}@keyframes br{to{transform:translateX(-160px)}}` + css;

  const P = mobile ? 44 : 56, col = [C.sky, C.marigold, C.coral, C.lime, C.lilac];
  const head = mobile ? T('Coin city', { font: 'display', size: 92, x: P, y: 118, fill: C.paper }) + T('Every stack is a day of my GitHub.', { size: 34, x: P + 2, y: 170, fill: C.dim })
    : T('Coin city', { font: 'display', size: 76, x: P, y: 108, fill: C.paper }) + T('Every stack is a day of my GitHub, redrawn daily.', { size: 27, x: P + 2, y: 150, fill: C.dim });
  const fy = oy + 6 * dy + (mobile ? 140 : 112);
  const facts = FACTS.map(([n, t], i) => { const x = mobile ? P + (i % 2) * 330 : P + i * 278, y = fy + (mobile ? Math.floor(i / 2) * 130 : 0); return T(n.toLocaleString('en-IN'), { font: 'display', size: mobile ? 72 : 60, x, y, fill: col[(i + 1) % 5] }) + T(t, { size: mobile ? 29 : 24, x: x + 2, y: y + (mobile ? 38 : 33), fill: C.paper }); }).join('');
  // main language of each public repo
  const shown = top.slice(0, 4), rest = top.slice(4).reduce((a, b) => a + b[1], 0); if (rest) shown.push(['Other', rest]);
  const sum = shown.reduce((a, b) => a + b[1], 0) || 1, by = fy + (mobile ? 246 : 104), bw = w - P * 2; let bx = P, lx = P, ly = by + (mobile ? 66 : 54), bar = '';
  bar += T('What my public repos are built in', { size: mobile ? 27 : 21, x: P + 1, y: by - 12, fill: C.dim });
  shown.forEach(([n, c], i) => { const ww = (bw * c) / sum; bar += `<rect x="${f(bx)}" y="${by}" width="${f(ww + .5)}" height="22" fill="${col[i]}"/>`; bx += ww; const t = `${n} ${c}`, sz = mobile ? 29 : 23, tw = width(t, { font: 'bold', size: sz }) + 56; if (lx + tw > w - P + 30) { lx = P; ly += sz * 1.5; } bar += rr(lx, ly - sz * .62, 16, 16, 4, `fill="${col[i]}"`) + T(t, { font: 'bold', size: sz, x: lx + 24, y: ly, fill: C.paper }); lx += tw; });
  return svg({ w, h, css, title: `Coin city: ${FACTS.map((x) => x.join(' ')).join(', ')}. Public repos by language: ${shown.map((x) => x.join(' ')).join(', ')}.`,
    defs: `<linearGradient id="sky" x2="0" y2="1"><stop stop-color="${C.plum}"/><stop offset=".7" stop-color="${C.ink}"/></linearGradient><linearGradient id="g" gradientUnits="userSpaceOnUse" x2="${w}"><stop stop-color="${C.sky}"/><stop offset="1" stop-color="${C.lilac}"/></linearGradient>`,
    body: `<rect width="${w}" height="${h}" fill="url(#sky)"/><g class="br" fill="none" stroke="url(#g)" stroke-width="1.1" opacity=".4"><path d="${braid({ w: w + 320, period: 160, amp: 30, lines: 9, y: 24 })}"/></g>${head}${s}${months}${facts}${bar}` });
}
save('coin-city.svg', city({ w: 1200, h: 770, weeks: 53, ox: 62, oy: 344, sx: 19.6, dx: 8.6, dy: 17, r: 8.6, hi: 150 }));
save('coin-city-mobile.svg', city({ w: 720, h: 1130, weeks: 22, ox: 56, oy: 390, sx: 26, dx: 10, dy: 24, r: 11.6, hi: 165, mobile: true }));
