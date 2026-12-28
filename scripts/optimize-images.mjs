// Create the WebP files the site serves next to each JPEG/PNG in public/images:
//   name.webp        full size, at most 1600px wide
//   name-800w.webp   for phones, when the picture is wider than 1000px
//   name-640w.webp   label covers only (public/images/covers), for small tiles
// and, for the lead picture of a page when it is narrower than 1200px (or an
// SVG), a 1200x630 card for link previews and Google Discover in
// public/images/share. The picture sits on a blurred copy of itself and is
// never enlarged. Cards need ImageMagick (brew install imagemagick).
// Transparent product cut-outs (*-cutout.png) that lead a page get the same
// card on plain white, at any width.
// Existing files are left alone, so run it after adding images:
//   npm run optimize:images
// Needs cwebp (brew install webp).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync } from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "public", "images");

function width(file) {
  const b = readFileSync(file);
  if (b.readUInt32BE(0) === 0x89504e47) return b.readUInt32BE(16);
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) {
      i++;
      continue;
    }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return b.readUInt16BE(i + 7);
    i += 2 + b.readUInt16BE(i + 2);
  }
  return 0;
}

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
}

function encode(src, out, resize) {
  const args = ["-quiet", "-q", "80", ...(resize ? ["-resize", String(resize), "0"] : []), src, "-o", out];
  execFileSync("cwebp", args);
}

let made = 0;
for (const file of walk(ROOT)) {
  if (!/\.(jpe?g|png)$/i.test(file) || file.includes(`${path.sep}share${path.sep}`)) continue;
  const base = file.replace(/\.(jpe?g|png)$/i, "");
  const w = width(file);
  try {
    const full = `${base}.webp`;
    if (!existsSync(full)) {
      encode(file, full, w > 1600 ? 1600 : 0);
      // A WebP that saves nothing is not worth serving.
      if (statSync(full).size >= statSync(file).size) unlinkSync(full);
      else made++;
    }
    if (!existsSync(full)) continue;
    const small = file.includes(`${path.sep}covers${path.sep}`) ? 640 : 800;
    const variant = `${base}-${small}w.webp`;
    if (w > small * 1.25 && !existsSync(variant)) {
      encode(file, variant, small);
      made++;
    }
  } catch (err) {
    console.error(`skipped ${path.relative(ROOT, file)}: ${err.message.split("\n")[0]}`);
  }
}
// Lead pictures: artist and festival `image` fields, first image of each post.
function leadImages() {
  const read = (f) => readFileSync(path.join(process.cwd(), f), "utf8");
  const list = (d) => readdirSync(path.join(process.cwd(), d)).filter((n) => n.endsWith(".mdx"));
  const found = [
    ...list("src/content/artists").map((n) => read(`src/content/artists/${n}`).match(/^image:\s*"?([^"\n]+)"?/m)?.[1]),
    ...list("src/content/blog").map((n) => read(`src/content/blog/${n}`).match(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)\)/)?.[1]),
    ...[...read("src/lib/festivals.ts").matchAll(/\bimage:\s*"([^"]+)"/g)].map((m) => m[1]),
  ];
  return new Set(found.map((u) => u?.match(/\/images\/([^?#]+)$/)?.[1]).filter(Boolean));
}

let cards = 0;
for (const rel of leadImages()) {
  const file = path.join(ROOT, decodeURIComponent(rel));
  const out = path.join(ROOT, "share", `${decodeURIComponent(rel).replace(/\//g, "-").replace(/\.\w+$/, "")}.jpg`);
  const svg = /\.svg$/i.test(file);
  const cutout = /-cutout\.png$/i.test(file);
  if (!existsSync(file) || existsSync(out) || (!svg && !cutout && width(file) >= 1200)) continue;
  mkdirSync(path.dirname(out), { recursive: true });
  const args = [
    "(", file, "-resize", "1200x630^", "-gravity", "center", "-extent", "1200x630", "-blur", "0x24", "-modulate", "55", ")",
    "(", file, "-resize", "1200x630>", ")", "-gravity", "center", "-composite",
  ];
  try {
    if (svg) {
      // Social networks do not show SVG. sharp (installed with Next.js) draws
      // the chart's text correctly, which ImageMagick often cannot.
      const { default: sharp } = await import("sharp");
      await sharp(file, { density: 192 })
        .resize(1200, 630, { fit: "contain", background: "white" })
        .flatten({ background: "white" })
        .jpeg({ quality: 85 })
        .toFile(out);
    } else if (cutout) {
      execFileSync("magick", [
        file, "-resize", "1120x570>", "-background", "white", "-gravity", "center", "-extent", "1200x630",
        "-flatten", "-strip", "-quality", "85", out,
      ]);
    } else {
      execFileSync("magick", [...args, "-strip", "-quality", "82", out]);
    }
    cards++;
  } catch (err) {
    console.error(`no share card for ${rel}: ${err.message.split("\n")[0]}`);
  }
}
console.log(`${made} files created, ${cards} share cards`);
