import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const config = readFileSync("src/config/site.ts", "utf8");
const background = config.match(/themeColor:\s*["'](#[0-9a-f]{6})["']/i)?.[1] ?? "#111315";
const accentName = config.match(/accent:\s*["']([a-z]+)["']/i)?.[1] ?? "red";
const accents = { red: "#e45b4f", blue: "#5b8def", green: "#4c9a75" };
const foreground = accents[accentName] ?? accents.red;

const rgb = (hex) => [1, 3, 5].map((offset) => Number.parseInt(hex.slice(offset, offset + 2), 16));
const [br, bg, bb] = rgb(background);
const [fr, fg, fb] = rgb(foreground);

const crcTable = Array.from({ length: 256 }, (_, value) => {
  let crc = value;
  for (let bit = 0; bit < 8; bit++) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1;
  return crc >>> 0;
});
const crc32 = (buffer) => {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
};
const chunk = (type, data = Buffer.alloc(0)) => {
  const name = Buffer.from(type);
  const body = Buffer.concat([name, data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
};

function createPng(size) {
  const rowLength = size * 4 + 1;
  const pixels = Buffer.alloc(rowLength * size);
  for (let y = 0; y < size; y++) {
    const v = y / size;
    const row = y * rowLength;
    pixels[row] = 0;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const tile = u >= 0.12 && u <= 0.88 && v >= 0.12 && v <= 0.88;
      const left = u >= 0.30 && u <= 0.41 && v >= 0.28 && v <= 0.72;
      const right = u >= 0.59 && u <= 0.70 && v >= 0.28 && v <= 0.72;
      const diagonal = u >= 0.40 + (v - 0.28) * 0.50 && u <= 0.51 + (v - 0.28) * 0.50 && v >= 0.28 && v <= 0.72;
      const darkMark = tile && (left || right || diagonal);
      const offset = row + 1 + x * 4;
      pixels[offset] = darkMark ? br : tile ? fr : br;
      pixels[offset + 1] = darkMark ? bg : tile ? fg : bg;
      pixels[offset + 2] = darkMark ? bb : tile ? fb : bb;
      pixels[offset + 3] = 255;
    }
  }

  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(pixels, { level: 9 })),
    chunk("IEND"),
  ]);
}

mkdirSync("public", { recursive: true });
for (const [name, size] of [["pwa-192.png", 192], ["pwa-512.png", 512], ["apple-touch-icon.png", 180]]) {
  writeFileSync("public/" + name, createPng(size));
  console.log("[icons] Generated " + name + " (" + size + "x" + size + ")");
}
