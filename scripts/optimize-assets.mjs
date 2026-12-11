import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "public", "images", "projects", "_source");
const OUT = path.join(ROOT, "public", "images", "projects");

const names = {
  "7adas.png": "7adas-ai",
  "1.png": "wazin-storefront",
  "2.png": "saudi-dates",
  "3.png": "homes-have",
  "11.png": "krz",
  "40.png": "tamplus",
  "38.png": "al-soliman",
  "5.png": "al-husayni",
  "14.png": "juliat-divers",
  "4.png": "wazin-auction",
  "6.png": "wazin-dashboard",
  "7.png": "stc-social-media",
  "39.png": "icbs-schools",
  "8.png": "ncpd-gov",
  "9.png": "wazin-platform",
  "10.png": "way14",
  "12.png": "wazin-storefront-2",
  "13.png": "mouzare-ncpd",
  "15.png": "wazin-checkout",
  "16.png": "saudi-dates-recipes",
  "17.png": "wazin-panel",
  "18.png": "tsway14",
  "19.png": "krz-demo",
  "20.png": "wazin-detail",
  "21.png": "wazin-account",
  "22.png": "way14-detail",
  "23.png": "wazin-orders",
  "24.png": "booking-demo",
  "25.png": "wazin-catalog",
  "26.png": "movies-demo",
  "27.png": "wazin-home",
  "28.png": "wazin-mobile",
  "29.png": "wazin-search",
  "30.png": "bezel-demo",
  "31.png": "minysoft-sales",
  "32.png": "minysoft",
  "33.png": "travel-demo",
  "34.png": "wazin-offers",
  "35.png": "food-search-demo",
  "36.png": "cv-link-demo",
  "37.png": "bakery-demo",
};

fs.mkdirSync(OUT, { recursive: true });

let count = 0;
for (const [source, name] of Object.entries(names)) {
  const input = path.join(SRC, source);
  if (!fs.existsSync(input)) {
    console.warn(`Missing source: ${source}`);
    continue;
  }
  const output = path.join(OUT, `${name}.webp`);
  const meta = await sharp(input).metadata();
  const width = Math.min(meta.width ?? 1600, 1600);
  await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);
  count += 1;
}

const portraitInput = path.join(ROOT, "public", "images", "portrait", "mohamed-salem-source.jpg");
const portraitOutput = path.join(ROOT, "public", "images", "portrait", "mohamed-salem.webp");
if (fs.existsSync(portraitInput)) {
  await sharp(portraitInput)
    .rotate()
    .resize({ width: 1100, withoutEnlargement: true })
    .webp({ quality: 88, effort: 5 })
    .toFile(portraitOutput);
}

console.log(`Optimized ${count} screenshots and the portrait.`);
