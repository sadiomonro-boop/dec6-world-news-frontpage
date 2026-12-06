import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const src = new URL("./entry.png", import.meta.url).pathname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const dest = join(outDir, "entry.png");

const data = readFileSync(src);
if (data.length > MAX_BYTES) {
  throw new Error(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
}
if (!data.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG file");
}
if (data.length < 33 || data.readUInt32BE(12) !== 0x49484452) {
  throw new Error("entry.png has no IHDR chunk");
}
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
if (!data.subarray(data.length - 12).equals(Buffer.from([0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]))) {
  throw new Error("entry.png does not end with a complete IEND chunk");
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
const written = readFileSync(dest);
if (!written.equals(data)) {
  throw new Error("copied entry.png differs from the source");
}
const sha = createHash("sha256").update(data).digest("hex");
console.log(`wrote ${dest} (${width}x${height}, ${data.length} bytes, sha256 ${sha})`);
