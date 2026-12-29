// Draws the phone booth sign and the keypad. Run by hand after changing the words:
//   node scripts/booth.mjs
import { readFileSync, writeFileSync } from "node:fs";

const font = (name, file) =>
  `@font-face{font-family:${name};src:url(data:font/woff2;base64,${readFileSync(new URL(`./fonts/${file}.woff2`, import.meta.url)).toString("base64")})}`;
const out = (file, svg) => writeFileSync(new URL(`../assets/${file}`, import.meta.url), svg);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const YELLOW = "#ffc800", RED = "#c8161d", BLUE = "#12358a", BOARD = "#1c1512", CREAM = "#fff3cf", LED = "#ff4a36";

// ---- the call: who speaks, what they say. Edit here.
const CALL = [
  ["Caller", "Is this Lakshya?"],
  ["Booth", "His profile. He's an engineering manager at Geta AI Labs."],
  ["Caller", "What does he build?"],
  ["Booth", "Software that calls, texts and answers people."],
  ["Caller", "How busy does it get?"],
  ["Booth", "1,500 to 2,000 requests a second."],
  ["Caller", "Can I talk to him?"],
  ["Booth", "Press 5."],
];

// ---- seven-segment digits for the call meter
const SEG = { a: "M4 0h18l-4 5H8z", b: "M24 2v19l-3 3-2-3V7z", c: "M24 46V27l-3-3-2 3v14z", d: "M4 48h18l-4-5H8z", e: "M2 46V27l3-3 2 3v14z", f: "M2 2v19l3 3 2-3V7z", g: "M7 21.5h12l3 2.5-3 2.5H7L4 24z" };
const LIT = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];
const H = 60;
const digit = (n) => [...LIT[n]].map((s) => `<path d="${SEG[s]}"/>`).join("");
const wheel = (x, base, seconds) => `<g transform="translate(${x} 0)">
<g opacity=".13">${digit(8)}</g>
<g clip-path="url(#cell)"><g class="w" style="--n:${-base * H}px;animation-timing-function:steps(${base});animation-duration:${seconds}s">${Array.from({ length: base }, (_, i) => `<g transform="translate(0 ${i * H})">${digit(i)}</g>`).join("")}</g></g></g>`;

const W = 840, TOP = 356, LINE = 37, HT = TOP + 118 + CALL.length * LINE;
const block = (x, big, small) => `<g transform="translate(${x} 222)"><rect width="226" height="92" fill="${RED}"/>
<text x="113" y="57" class="s" font-size="62" fill="#fff" text-anchor="middle">${big}</text>
<text x="113" y="81" class="s" font-size="19" fill="${CREAM}" text-anchor="middle">${small}</text></g>`;

out("booth.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HT}" role="img" aria-label="A yellow phone booth sign for Lakshya Tyagi, above a live call transcript">
<style>${font("Sign", "sign")}${font("Talk", "talk")}
.s{font-family:Sign,sans-serif;font-weight:800}.t{font-family:Talk,sans-serif;font-weight:500}
@media (prefers-reduced-motion:no-preference){
.w{animation:roll linear infinite}
.l{animation:say .01s both}
@keyframes roll{to{transform:translateY(var(--n))}}
@keyframes say{from{opacity:0}}}
</style>
<clipPath id="cell"><rect y="-2" width="26" height="52"/></clipPath>
<path d="M18 ${TOP - 20}H822V${HT}H18z" fill="${BOARD}"/>
<rect width="${W}" height="336" rx="5" fill="${YELLOW}"/>
<rect x="11" y="11" width="818" height="314" fill="none" stroke="${RED}" stroke-width="5"/>
<text x="420" y="66" class="s" font-size="44" fill="${RED}" text-anchor="middle">लक्ष्य त्यागी</text>
<text x="420" y="177" class="s" font-size="124" fill="${BLUE}" text-anchor="middle" textLength="742" lengthAdjust="spacingAndGlyphs">Lakshya Tyagi</text>
${block(49, "STT", "Speech to text")}${block(307, "LLM", "Large language model")}${block(565, "TTS", "Text to speech")}
<g transform="translate(52 ${TOP + 14})"><rect x="-10" y="-13" width="176" height="74" fill="#0b0504"/>
<g fill="${LED}">${wheel(0, 6, 3600)}${wheel(34, 10, 600)}<rect x="72" y="13" width="6" height="6"/><rect x="72" y="30" width="6" height="6"/>${wheel(88, 6, 60)}${wheel(122, 10, 10)}</g>
<text x="188" y="34" class="t" font-size="27" fill="${CREAM}">On a call</text></g>
${CALL.map(([who, line], i) => {
  const y = TOP + 122 + i * LINE, booth = who === "Booth";
  return `<g class="l" style="animation-delay:${(0.8 + i * 1.3).toFixed(1)}s"><text x="42" y="${y}" class="t" font-size="27" fill="${booth ? YELLOW : "#b9a898"}">${who}</text><text x="142" y="${y}" class="t" font-size="27" fill="${booth ? "#fff" : "#d9cbbd"}">${esc(line)}</text></g>`;
}).join("\n")}
</svg>`);

// ---- keypad
[["1", "Work"], ["2", "Voice"], ["3", "Tools"], ["4", "Robot"], ["5", "Talk"]].forEach(([n, label]) =>
  out(`key-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 158" role="img" aria-label="Key ${n}: ${label}">
<style>${font("Sign", "sign")}text{font-family:Sign,sans-serif;font-weight:800;text-anchor:middle}</style>
<rect x="4" y="12" width="152" height="142" rx="20" fill="${n === "5" ? "#7e0b10" : "#a87f00"}"/>
<rect x="4" y="4" width="152" height="138" rx="20" fill="${n === "5" ? RED : YELLOW}"/>
<text x="80" y="88" font-size="86" fill="${n === "5" ? "#fff" : BLUE}">${n}</text>
<text x="80" y="124" font-size="33" fill="${n === "5" ? "#fff" : BOARD}">${label}</text></svg>`));
