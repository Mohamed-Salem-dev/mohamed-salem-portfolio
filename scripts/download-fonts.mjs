import fs from "node:fs";
import path from "node:path";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const OUT = path.resolve("public/fonts");

const families = [
  {
    name: "Readex Pro (arabic)",
    url: "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@200..700&display=swap",
    include: (block) => /\/\* arabic \*\//.test(block),
    file: "readex-pro-arabic.woff2",
  },
  {
    name: "Readex Pro (latin)",
    url: "https://fonts.googleapis.com/css2?family=Readex+Pro:wght@200..700&display=swap",
    include: (block) => /\/\* latin \*\//.test(block),
    file: "readex-pro-latin.woff2",
  },
  {
    name: "Inter",
    url: "https://fonts.googleapis.com/css2?family=Inter:wght@400..800&display=swap",
    include: (block) => /\/\* latin \*\//.test(block),
    file: "inter-latin.woff2",
  },
  {
    name: "IBM Plex Sans Arabic",
    url: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap",
    include: (block) => /\/\* arabic \*\//.test(block),
    file: "ibm-plex-sans-arabic-arabic.woff2",
  },
  {
    name: "IBM Plex Sans Arabic (latin)",
    url: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap",
    include: (block) => /\/\* latin \*\//.test(block),
    file: "ibm-plex-sans-arabic-latin.woff2",
  },
];

fs.mkdirSync(OUT, { recursive: true });

for (const family of families) {
  const css = await fetch(family.url, { headers: { "User-Agent": UA } }).then(
    (r) => r.text(),
  );
  const blocks = css.split(/(?=\/\*)/);
  const block = blocks.find(family.include);
  const url = block && block.match(/url\((https:\/\/[^)]+\.woff2)\)/)?.[1];
  if (!url) {
    console.error(`Could not locate font file for ${family.name}`);
    continue;
  }
  const buf = Buffer.from(await fetch(url).then((r) => r.arrayBuffer()));
  fs.writeFileSync(path.join(OUT, family.file), buf);
  console.log(`${family.file}: ${buf.length} bytes`);
}
