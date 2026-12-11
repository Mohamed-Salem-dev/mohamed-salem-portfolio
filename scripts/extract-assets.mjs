import fs from "node:fs";

const htmlPath = process.argv[2];
const html = fs.readFileSync(htmlPath, "utf8");

const pairs = [];
const re = /<a\s+href="([^"]+)"[^>]*>\s*<img\s+src="assets\/images\/projects\/([^"]+)"/gis;
let m;
while ((m = re.exec(html)) !== null) {
  pairs.push({ url: m[1].trim(), file: m[2].trim() });
}

const unique = [...new Map(pairs.map((p) => [p.file, p])).values()];
console.log(JSON.stringify(unique, null, 2));
