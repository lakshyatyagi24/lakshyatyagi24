// Prints the last 12 months of GitHub contributions as a phone booth bill.
// Reads the public profile calendar, so it needs no token. Run weekly by .github/workflows/bill.yml
import { readFileSync, writeFileSync } from "node:fs";

const USER = "lakshyatyagi24";
const res = await fetch(`https://github.com/users/${USER}/contributions`, { signal: AbortSignal.timeout(20000) });
if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
const html = await res.text();

const dates = new Map([...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)].map((m) => [m[2], m[1]]));
const days = [...html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contribution/g)]
  .filter((m) => dates.has(m[1]))
  .map((m) => ({ date: dates.get(m[1]), n: m[2] === "No" ? 0 : Number(m[2].replace(/,/g, "")) }))
  .sort((a, b) => a.date.localeCompare(b.date));
// Never overwrite a good bill with a half-read page.
if (days.length < 360 || days.length !== dates.size) throw new Error(`Read ${days.length} of ${dates.size} days. GitHub may have changed the page.`);

const byMonth = new Map();
for (const d of days) byMonth.set(d.date.slice(0, 7), (byMonth.get(d.date.slice(0, 7)) ?? 0) + d.n);
const months = [...byMonth].slice(-12);
const kept = days.filter((d) => d.date.slice(0, 7) >= months[0][0]);
const total = kept.reduce((s, d) => s + d.n, 0);
const best = kept.reduce((a, b) => (b.n > a.n ? b : a));
let run = 0, longest = 0;
for (const d of kept) longest = Math.max(longest, (run = d.n ? run + 1 : 0));

const nice = (d, o) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...o });
const num = (n) => n.toLocaleString("en-US");
const max = Math.max(...months.map((m) => m[1]), 1);
const INK = "#2b2a45", W = 440;
const font = readFileSync(new URL("./fonts/bill.woff2", import.meta.url)).toString("base64");
let y = 58;
const parts = [];
const mid = (s, size, gap) => { parts.push(`<text x="220" y="${y}" font-size="${size}" text-anchor="middle">${s}</text>`); y += gap; };
const pair = (a, b, size = 20, gap = 30) => { parts.push(`<text x="34" y="${y}" font-size="${size}">${a}</text><text x="406" y="${y}" font-size="${size}" text-anchor="end">${b}</text>`); y += gap; };
const rule = () => { parts.push(`<path d="M34 ${y - 12}H406" stroke="${INK}" stroke-width="2" stroke-dasharray="5 5"/>`); y += 20; };

mid("Contribution bill", 32, 32);
mid(`Printed ${nice(days.at(-1).date, { day: "numeric", month: "long", year: "numeric" })}`, 18, 34);
rule();
for (const [m, n] of months) {
  parts.push(`<rect x="142" y="${y - 14}" width="${((n / max) * 180).toFixed(1)}" height="13"/>`);
  pair(nice(`${m}-01`, { month: "short", year: "numeric" }).replace("Sept", "Sep"), num(n));
}
rule();
pair("Busiest day", `${num(best.n)} on ${nice(best.date, { day: "numeric", month: "short" })}`);
pair("Longest run", `${longest} ${longest === 1 ? "day" : "days"}`, 20, 38);
pair("Total", num(total), 34, 34);
const h = y + 14;
const teeth = Array.from({ length: 22 }, (_, i) => `L${W - i * 20 - 10} ${h - 12}L${W - i * 20 - 20} ${h}`).join("");

writeFileSync(new URL("../assets/bill.svg", import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" role="img" aria-label="${num(total)} contributions in the last 12 months, busiest day ${best.n}, longest run ${longest} days">
<style>@font-face{font-family:Bill;src:url(data:font/woff2;base64,${font})}text{font-family:Bill,monospace}</style>
<path d="M0 0H${W}V${h}${teeth}z" fill="#f3d3dc"/><g fill="${INK}">${parts.join("\n")}</g></svg>`);
console.log(`${num(total)} contributions, ${days.length} days read`);
