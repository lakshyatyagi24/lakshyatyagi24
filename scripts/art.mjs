// Draws every picture in the README. Edit the words below, then run:
//   node scripts/art.mjs
// Wrapped numbers come from the public contribution calendar, so no token is needed.
import { readFileSync, writeFileSync } from "node:fs";

const USER = "lakshyatyagi24", YEAR = 2026;
const CHAT = [
  ["them", "bhai tu karta kya hai 💀"],
  ["me", "i teach computers to pick up the phone"],
  ["them", "so... call centre?"],
  ["me", "AI voice agents. they listen, think, talk back"],
  ["them", "does anyone actually use it"],
  ["me", "900+ accounts, up to 2,000 requests a second"],
  ["them", "ok that's kinda insane 😭"],
];
const TIERS = [
  ["S", "#ff4d6d", ["PostgreSQL", "Node.js", "Redis"]],
  ["A", "#ff9f1c", ["Python", "FastAPI", "Docker"]],
  ["B", "#ffe14d", ["AWS", "MongoDB", "Qdrant"]],
  ["F", "#8d99ff", ["Friday deploys", "\"quick call?\""]],
];
const TAPE = "it works on my machine  ✦  ship it  ✦  skill issue  ✦  let him cook  ✦  prod is fine  ✦  ";

const INK = "#120b2e", VIOLET = "#6a2cff", PINK = "#ff4fa3", LIME = "#c8ff2e", SKY = "#5ce1ff", WHITE = "#fff";
const b64 = (f) => readFileSync(new URL(`./fonts/${f}.woff2`, import.meta.url)).toString("base64");
const CSS = `@font-face{font-family:Loud;src:url(data:font/woff2;base64,${b64("loud")})}@font-face{font-family:Chat;src:url(data:font/woff2;base64,${b64("chat")})}
.d{font-family:Loud,sans-serif;font-weight:900}.c{font-family:Chat,"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif;font-weight:600}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const wide = (s, size) => [...s].reduce((w, ch) => w + (/[iljtfr.,'"!: ]/.test(ch) ? 0.3 : /[mwMW]/.test(ch) ? 0.82 : ch > "\u2fff" ? 1.3 : /[A-Z]/.test(ch) ? 0.66 : 0.55), 0) * size;
const save = (file, w, h, label, css, body) => writeFileSync(new URL(`../assets/${file}.svg`, import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><style>${CSS}${css}</style>${body}</svg>`);

// ---- hero
const sticker = (x, y, turn, fill, ink, text, delay) => {
  const w = wide(text, 27) + 44;
  return `<g transform="translate(${x} ${y}) rotate(${turn})"><g class="pop" style="animation-delay:${delay}s"><rect x="${-w / 2}" y="-27" width="${w}" height="54" rx="27" fill="${fill}" stroke="${INK}" stroke-width="4"/><text y="9" class="c" font-size="27" fill="${ink}" text-anchor="middle">${esc(text)}</text></g></g>`;
};
const star = (x, y, r, fill) => `<g transform="translate(${x} ${y})"><path class="spin" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" d="${Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, q = i % 2 ? r * 0.72 : r; return `${i ? "L" : "M"}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join("")}z"/></g>`;
const name = (text, y, len) => [[10, INK], [0, LIME]].map(([o, f]) => `<text x="${42 + o}" y="${y + o}" class="d" font-size="136" textLength="${len}" lengthAdjust="spacingAndGlyphs" fill="${f}" stroke="${INK}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">${text}</text>`).join("");
save("hero", 840, 470, "lakshya tyagi", `
@media (prefers-reduced-motion:no-preference){.spin{animation:s 16s linear infinite}.tape{animation:t 22s linear infinite}.pop{animation:p .5s cubic-bezier(.3,1.7,.5,1) both}
@keyframes s{to{transform:rotate(360deg)}}@keyframes t{to{transform:translateX(-1290px)}}@keyframes p{from{transform:scale(0)}}}`,
`<clipPath id="r"><rect width="840" height="470" rx="28"/></clipPath><g clip-path="url(#r)">
<rect width="840" height="470" fill="${VIOLET}"/><circle cx="770" cy="60" r="190" fill="${PINK}"/><circle cx="60" cy="400" r="150" fill="${SKY}"/>
${star(724, 92, 74, WHITE)}<text x="724" y="103" class="d" font-size="30" fill="${INK}" text-anchor="middle">24/7</text>
${name("lakshya", 178, 590)}${name("tyagi", 316, 452)}
${sticker(694, 226, 6, WHITE, INK, "builds voice AI", 0.3)}${sticker(690, 298, -5, PINK, INK, "eng manager", 0.5)}${sticker(690, 364, 3, SKY, INK, "pune, india", 0.7)}
<g transform="rotate(-1.5 420 430)"><rect x="-20" y="404" width="880" height="80" fill="${INK}"/><g class="tape">${[0, 1290, 2580].map((x) => `<text x="${x}" y="441" class="c" font-size="28" fill="${LIME}" textLength="1290" xml:space="preserve">${TAPE}</text>`).join("")}</g></g></g>`);

// ---- chat
{
  let y = 96, t = 0.4, body = "";
  CHAT.forEach(([who, text], i) => {
    const me = who === "me", w = wide(text, 29) * 1.07 + 50, x = me ? 806 - w : 34, tail = CHAT[i + 1]?.[0] !== who;
    const dots = me ? `<g class="dots" style="animation-delay:${t}s"><rect x="716" y="${y}" width="90" height="54" rx="27" fill="${VIOLET}"/>${[743, 761, 779].map((cx) => `<circle cx="${cx}" cy="${y + 27}" r="6" fill="#fff"/>`).join("")}</g>` : "";
    if (me) t += 0.9;
    body += `${dots}<g class="say" style="animation-delay:${t.toFixed(1)}s"><rect x="${x}" y="${y}" width="${w}" height="54" rx="27" fill="${me ? VIOLET : "#2c2840"}"/>${tail ? `<rect x="${me ? 782 : 34}" y="${y + 30}" width="24" height="24" rx="5" fill="${me ? VIOLET : "#2c2840"}"/>` : ""}<text x="${x + w / 2}" y="${y + 37}" class="c" font-size="29" fill="#fff" text-anchor="middle">${esc(text)}</text></g>`;
    t += 1; y += 68;
  });
  save("chat", 840, y + 52, "A chat about what Lakshya builds", `
.dots{opacity:0}@media (prefers-reduced-motion:no-preference){.dots{animation:d .9s linear}.say{animation:a .01s both}@keyframes a{from{opacity:0}}@keyframes d{0%,99%{opacity:1}100%{opacity:0}}}`,
  `<rect width="840" height="${y + 52}" rx="28" fill="${INK}"/><circle cx="58" cy="48" r="24" fill="${PINK}"/><text x="58" y="58" class="d" font-size="24" fill="${INK}" text-anchor="middle">L</text><text x="96" y="58" class="c" font-size="30" fill="#fff">lakshya</text>${body}<text x="806" y="${y + 20}" class="c" font-size="22" fill="#a79fce" text-anchor="end">Read 3:07 AM</text>`);
}

// ---- wrapped
{
  const res = await fetch(`https://github.com/users/${USER}/contributions?from=${YEAR}-01-01&to=${YEAR}-12-31`, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const html = await res.text();
  const dates = new Map([...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)].map((m) => [m[2], m[1]]));
  const days = [...html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)]
    .map((m) => ({ date: dates.get(m[1]), n: m[2] === "No" ? 0 : +m[2].replace(/,/g, "") }))
    .filter((d) => d.date?.startsWith(YEAR)).sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 300) throw new Error(`Only read ${days.length} days. GitHub may have changed the page.`);
  const total = days.reduce((s, d) => s + d.n, 0), best = days.reduce((a, b) => (b.n > a.n ? b : a));
  let run = 0, longest = 0;
  for (const d of days) longest = Math.max(longest, (run = d.n ? run + 1 : 0));
  const day = new Date(best.date).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" });
  const n = total.toLocaleString("en-US");
  console.log({ days: days.length, total, longest, best });
  save("wrapped", 840, 500, `${YEAR} wrapped: ${n} contributions, ${longest} days in a row, busiest day ${best.n}`, "",
  `<rect width="840" height="500" rx="28" fill="${LIME}"/>
<text x="40" y="70" class="d" font-size="34" fill="${INK}">${YEAR} wrapped</text>
<text x="36" y="212" class="d" font-size="150" fill="${INK}" textLength="768" lengthAdjust="spacingAndGlyphs">${n}</text>
<text x="40" y="280" class="c" font-size="31" fill="${INK}">GitHub contributions. yes he's okay. probably.</text>
<rect x="40" y="304" width="370" height="160" rx="24" fill="${PINK}"/><text x="64" y="386" class="d" font-size="72" fill="${INK}">${longest}</text><text x="64" y="434" class="c" font-size="24" fill="${INK}">days without touching grass</text>
<rect x="430" y="304" width="370" height="160" rx="24" fill="${VIOLET}"/><text x="454" y="386" class="d" font-size="72" fill="#fff">${best.n}</text><text x="454" y="434" class="c" font-size="24" fill="#fff">on ${day}. who hurt him</text>`);
}

// ---- tier list
{
  const ROW = 92;
  save("tiers", 840, TIERS.length * ROW + 24, `Tier list. ${TIERS.map(([t, , x]) => `${t}: ${x.join(", ").replace(/"/g, "")}`).join(". ")}`, "",
  `<rect width="840" height="${TIERS.length * ROW + 24}" rx="28" fill="${INK}"/>${TIERS.map(([tier, fill, items], i) => {
    let x = 140; const y = 16 + i * ROW;
    return `<rect x="16" y="${y}" width="100" height="${ROW - 8}" rx="16" fill="${fill}"/><text x="66" y="${y + 59}" class="d" font-size="46" fill="${INK}" text-anchor="middle">${tier}</text>${items.map((s) => { const w = wide(s, 30) + 44, g = `<rect x="${x}" y="${y + 12}" width="${w}" height="60" rx="14" fill="#2c2840"/><text x="${x + w / 2}" y="${y + 52}" class="c" font-size="30" fill="#fff" text-anchor="middle">${esc(s)}</text>`; x += w + 12; return g; }).join("")}`;
  }).join("")}`);
}

// ---- link stickers
for (const [file, text, fill, ink] of [["linkedin", "LinkedIn", SKY, INK], ["x", "X", PINK, INK], ["dev", "DEV", LIME, INK]])
  save(`link-${file}`, 250, 84, text, "", `<rect x="4" y="10" width="242" height="70" rx="35" fill="${INK}"/><rect x="4" y="4" width="242" height="70" rx="35" fill="${fill}" stroke="${INK}" stroke-width="4"/><text x="125" y="50" class="d" font-size="30" fill="${ink}" text-anchor="middle">${text}</text>`);
