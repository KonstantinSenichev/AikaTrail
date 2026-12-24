// Weaves the rug at the top of each page from the sample week its screenshots show.
// Every band is one session, as wide as its minutes; undyed cotton separates the days.
// The sessions are in tools/rug-weeks.json: [day of December 2026, minutes, activity]. They come from the
// app repository's app-store/tools/prepare_data.py, run as of the date each language's captures use
// (English and Finnish/Swedish 2026-12-16, German/Spanish 2026-12-18; "--now ...T11:15 --finished"). The Japanese,
// Korean, and Chinese stories are their own ("--lang ja|ko|zh-Hans|zh-Hant --now 2026-12-24T20:08 --finished"); Korean and both
// Chinese weeks have the same sessions, "zh" here. Their activities keep the names of the colors they use: "read" and
// "read-work" are the two study activities, "write" documents, "guitar" reading, "yoga" the gym, and "walk" running or a walk.
// Usage: node tools/weave-rug.mjs (needs cwebp). Writes assets/rug/ and prints the numbers the pages'
// markup uses: the bands of the whole rug, and of the one-day strips phones show, in percent.
import fs from "node:fs";
import zlib from "node:zlib";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.join(import.meta.dirname, "..");
const weeks = JSON.parse(fs.readFileSync(path.join(root, "tools/rug-weeks.json")));
const outDir = path.join(root, "assets/rug");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rug-"));

const DYES = {
  read: [255, 181, 122], "read-work": [242, 130, 107], write: [95, 143, 208],
  walk: [110, 114, 218], yoga: [143, 214, 251], guitar: [54, 174, 149], cotton: [244, 243, 238],
};
const NIGHT = 34, HEM = 60; // cotton between days and at both ends, in the same unit as minutes

function plan(week) {
  const bands = [["cotton", HEM]], spans = [];
  let pos = HEM, day = week[0][0];
  for (const [d, minutes, activity] of week) {
    if (d !== day) { bands.push(["cotton", NIGHT]); pos += NIGHT; day = d; }
    bands.push([activity, minutes]);
    spans.push({ day: d, activity, start: pos, size: minutes });
    pos += minutes;
  }
  bands.push(["cotton", HEM]);
  const total = pos + HEM;
  for (const s of spans) { s.start = +(s.start / total * 100).toFixed(3); s.size = +(s.size / total * 100).toFixed(3); }
  return { bands, spans, total };
}

const hash = (x, y) => {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const smooth = t => t * t * (3 - 2 * t);
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}

// length: pixels along the week; across: pixels across the rug; stripMinutes: how much time one rag strip covers.
function weave({ bands, total }, length, across, stripMinutes) {
  const k = length / total, strips = [];
  let x = 0, seed = 7;
  const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (const [dye, minutes] of bands) {
    const n = Math.max(1, Math.round(minutes / stripMinutes));
    for (let i = 0, used = 0; i < n; i++) {
      const w = i === n - 1 ? minutes * k - used : minutes * k / n * (.86 + random() * .28);
      used += w;
      strips.push({ x, w, dye, tone: (random() - .5) * .2, phase: random() * 100 });
      x += w;
    }
  }
  const S = length / strips.length, pitch = S * 1.75, px = new Float32Array(length * across * 4);
  for (let i = 0, n = 0; i < length; i++) {
    while (n < strips.length - 1 && i >= strips[n].x + strips[n].w) n++;
    const s = strips[n], dye = DYES[s.dye], fx = Math.min(.999, Math.max(.001, (i + .5 - s.x) / s.w));
    // Each strip turns at the selvedge, a little unevenly.
    const r = s.w / 2, cut = r - Math.sqrt(Math.max(0, r * r - ((fx - .5) * s.w) ** 2));
    const top = S * .45 * hash(n, 5) + cut, bottom = across - S * .45 * hash(n, 9) - cut;
    const ridge = Math.sqrt(Math.max(0, 1 - ((fx - .5) * 1.92) ** 2));
    for (let j = 0; j < across; j++) {
      const inside = Math.min(j - top, bottom - j), alpha = Math.max(0, Math.min(1, inside + .5));
      if (!alpha) continue;
      const v = (j + (noise(i * .004, j * .02) - .5) * S * .5) / pitch, warp = Math.floor(v);
      const wave = Math.cos((v + (n & 1)) * Math.PI) / 2 + .5;
      const relief = .5 + .5 * ridge * (.66 + .34 * wave);
      const crease = noise(i / S * 3.2 + s.phase, j / S * .5) - .5;
      const mottle = noise(i / S * .7 + s.phase * 3, j / S * .2 + s.phase) - .5;
      const grain = hash(i, j) - .5;
      const light = relief * (1.05 + s.tone + crease * .26 + mottle * .22) + grain * .06 - (fx - .42) * .08;
      let c = dye.map(d => d * light);
      // Faded patches of printed cloth in some strips.
      const print = noise(i / S * 1.3 + s.phase * 7, j / S * .8);
      if (s.dye !== "cotton" && print > .7) c = c.map(d => d + (print - .7) * 210 * (1 - d / 300));
      // The cotton warp thread, where it crosses over this strip.
      const off = Math.abs(v - warp - .5) * pitch, thick = Math.max(1, S * .16);
      if ((n + warp) & 1) {
        if (off < thick) {
          const round = Math.sqrt(1 - (off / thick) ** 2), e = Math.max(0, Math.min(1, (1 - Math.abs(fx - .5) * 1.7) * 3));
          c = c.map((d, q) => d * (1 - e) + e * ([242, 240, 231][q] * (.6 + .4 * round) + grain * 12));
        } else if (off < thick * 2.1) c = c.map(d => d * .85);
      }
      const edge = .74 + .26 * Math.min(1, inside / (S * .6)), o = (j * length + i) * 4;
      px[o] = c[0] * edge; px[o + 1] = c[1] * edge; px[o + 2] = c[2] * edge; px[o + 3] = alpha * 255;
    }
  }
  return px;
}

const crcTable = Array.from({ length: 256 }, (_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function png(px, w, h) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const from = (y * w + x) * 4, to = y * (w * 4 + 1) + 1 + x * 4;
    for (let c = 0; c < 4; c++) raw[to + c] = Math.max(0, Math.min(255, px[from + c]));
  }
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]), size = Buffer.alloc(4), sum = Buffer.alloc(4);
    let crc = ~0; for (const b of body) crc = crcTable[(crc ^ b) & 255] ^ (crc >>> 8);
    size.writeUInt32BE(data.length); sum.writeUInt32BE(~crc >>> 0);
    return Buffer.concat([size, body, sum]);
  };
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}

// Loose warp threads: they run under the rug and trail off where the week ends.
function threads() {
  const n = 40, L = 1600, W = 400;
  let d = "";
  for (let i = 0; i < n; i++) {
    const at = (i + .5) * W / n, a = Math.sin(i * 2.1) * 4.2, b = Math.cos(i * 1.3) * 6.5;
    const p = [[0, at], [L * .3, at + a], [L * .62, at - b], [L, at + b]].map(q => q.map(z => +z.toFixed(1)).join(" "));
    d += `M${p[0]}C${p[1]} ${p[2]} ${p[3]}`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${W}" preserveAspectRatio="none"><path d="${d}" transform="translate(0 2.5)" fill="none" stroke="#0b1a15" stroke-opacity=".3" stroke-width="2.2" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="#f1eee4" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>\n`;
}

fs.mkdirSync(outDir, { recursive: true });
const layout = {}, r = v => +v.toFixed(2);
// One day's strip: --d is its length beside the longest day's, --x and --k place the rug image behind it.
function strips(spans) {
  const days = [...new Set(spans.map(s => s.day))].map(day => {
    const bands = spans.filter(s => s.day === day), start = bands[0].start;
    return { day, bands, start, size: bands.at(-1).start + bands.at(-1).size - start };
  });
  const longest = Math.max(...days.map(d => d.size));
  return days.map(({ day, bands, start, size }) => ({
    day, d: r(size / longest), x: r(start / (100 - size) * 100), k: r(10000 / size),
    bands: bands.map(b => ({ activity: b.activity, s: r((b.start - start) / size * 100), w: r(b.size / size * 100) })),
  }));
}
for (const [name, week] of Object.entries(weeks)) {
  const p = plan(week);
  layout[name] = { rug: p.spans, strips: strips(p.spans) };
  const src = path.join(tmp, `${name}.png`);
  fs.writeFileSync(src, png(weave(p, 2720, 720, 12), 2720, 720));
  for (const w of [2720, 1360]) execFileSync("cwebp", ["-quiet", "-q", "70", "-alpha_q", "90", "-resize", String(w), "0", src, "-o", path.join(outDir, `week-${name}-${w}.webp`)]);
}
fs.writeFileSync(path.join(outDir, "warp.svg"), threads());
fs.rmSync(tmp, { recursive: true });
console.log(JSON.stringify(layout));
