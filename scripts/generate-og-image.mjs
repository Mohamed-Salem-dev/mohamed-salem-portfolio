import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const width = 1200;
const height = 630;
const output = "public/images/og/mohamed-salem-og.jpg";

const portrait = await sharp("public/images/portrait/Ms-lig.jpg")
  .resize(width, height, { fit: "cover", position: "right" })
  .modulate({ brightness: 0.82 })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#080a09" stop-opacity="0.97" />
      <stop offset="0.52" stop-color="#080a09" stop-opacity="0.86" />
      <stop offset="1" stop-color="#080a09" stop-opacity="0.18" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#shade)" />
</svg>`);

const text = Buffer.from(`
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <g font-family="Arial, Helvetica, sans-serif">
    <text x="72" y="182" font-size="22" font-weight="700" letter-spacing="4" fill="#1d81d8">SENIOR FRONTEND ENGINEER</text>
    <text x="72" y="276" font-size="78" font-weight="700" fill="#f5f2ea">Mohamed Salem</text>
    <text x="72" y="338" font-size="34" fill="#d8d5cc">React.js · Next.js · TypeScript</text>
    <rect x="72" y="384" width="92" height="4" rx="2" fill="#1d81d8" />
    <text x="72" y="438" font-size="26" fill="#aca99f">Cairo, Egypt · Frontend architecture · AI integration</text>
  </g>
</svg>`);

await mkdir("public/images/og", { recursive: true });

await sharp(portrait)
  .composite([
    { input: overlay, blend: "over" },
    { input: text, blend: "over" },
  ])
  .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
  .toFile(output);

console.log(`Generated ${output} (${width}x${height})`);
