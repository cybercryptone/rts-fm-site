import { openSync, readSync, closeSync, existsSync } from "node:fs";
import path from "node:path";

// Intrinsic width/height for self-hosted images, read from the file header at
// render time so <img> tags can carry width/height and reserve space before
// load (avoids layout shift). Only JPEG and PNG are parsed; anything else, or
// any remote URL, returns undefined and the tag simply renders without size
// attributes as before.
const cache = new Map<string, { width: number; height: number } | undefined>();

function localPath(src: string): string | undefined {
  const m = src.match(/^(?:https:\/\/rts\.fm)?(\/images\/[^?#]+)$/);
  return m ? path.join(process.cwd(), "public", decodeURIComponent(m[1])) : undefined;
}

function readDims(file: string): { width: number; height: number } | undefined {
  let fd: number | undefined;
  try {
    fd = openSync(file, "r");
    const head = Buffer.alloc(32);
    readSync(fd, head, 0, 32, 0);
    if (head.readUInt32BE(0) === 0x89504e47) {
      return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
    }
    if (head[0] === 0xff && head[1] === 0xd8) {
      // Walk JPEG segments until a start-of-frame marker.
      const buf = Buffer.alloc(1 << 16);
      const n = readSync(fd, buf, 0, buf.length, 0);
      let i = 2;
      while (i + 9 < n) {
        if (buf[i] !== 0xff) {
          i++;
          continue;
        }
        const marker = buf[i + 1];
        if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
          return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
        }
        i += 2 + buf.readUInt16BE(i + 2);
      }
    }
  } catch {
    /* missing file or unreadable header: render without dimensions */
  } finally {
    if (fd !== undefined) closeSync(fd);
  }
  return undefined;
}

export function getImageDims(src: string | undefined) {
  if (!src) return undefined;
  if (cache.has(src)) return cache.get(src);
  const file = localPath(src);
  const dims = file ? readDims(file) : undefined;
  cache.set(src, dims);
  return dims;
}

// If a self-hosted JPEG/PNG has a sibling .webp file in /public, return its
// URL (same host prefix as the source) so the renderer can offer it through
// <picture> with the original as the fallback. Remote or unconverted images
// return undefined and render as a plain <img>, exactly as before.
const webpCache = new Map<string, string | undefined>();

export function getWebpVariant(src: string | undefined) {
  if (!src) return undefined;
  if (webpCache.has(src)) return webpCache.get(src);
  const m = src.match(/^((?:https:\/\/rts\.fm)?\/images\/[^?#]+)\.(?:jpe?g|png)$/i);
  let out: string | undefined;
  if (m) {
    const file = localPath(`${m[1]}.webp`);
    if (file && existsSync(file)) out = `${m[1]}.webp`;
  }
  webpCache.set(src, out);
  return out;
}

function publicVariant(webp: string, suffix: string) {
  const variant = webp.replace(/\.webp$/, `-${suffix}.webp`);
  const file = localPath(variant);
  return file && existsSync(file) ? variant : undefined;
}

// srcset for the page column: the 800px copy for phones plus the full WebP.
export function getWebpSrcSet(src: string | undefined) {
  const webp = getWebpVariant(src);
  if (!webp) return undefined;
  const small = publicVariant(webp, "800w");
  const dims = getImageDims(src);
  return small && dims ? `${small} 800w, ${webp} ${Math.min(dims.width, 1600)}w` : webp;
}

// The WebP to use for small square tiles.
export function getTileVariant(src: string | undefined) {
  const webp = getWebpVariant(src);
  return webp ? (publicVariant(webp, "640w") ?? webp) : undefined;
}

// The 1200x630 card made by scripts/optimize-images.mjs for a narrow or SVG
// lead picture, used for link previews. Other images are returned unchanged.
export function getShareImage(src: string) {
  const m = src.match(/^((?:https:\/\/rts\.fm)?)\/images\/([^?#]+)\.\w+$/);
  if (!m) return src;
  const card = `/images/share/${m[2].replace(/\//g, "-")}.jpg`;
  const file = localPath(card);
  return file && existsSync(file) ? `${m[1]}${card}` : src;
}
