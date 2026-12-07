import { mkdir, writeFile } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const families = [
  { name: "Amiri", query: "Amiri:wght@400;700", slug: "amiri" },
  { name: "Amiri Quran", query: "Amiri+Quran", slug: "amiri-quran" },
  { name: "IBM Plex Sans Arabic", query: "IBM+Plex+Sans+Arabic:wght@300;400;500;600", slug: "plex-arabic" },
];

const outDir = "/downloads/riwaq/app/fonts";
await mkdir(outDir, { recursive: true });

let css = "";
let i = 0;
for (const fam of families) {
  const url = `https://fonts.googleapis.com/css2?family=${fam.query}&display=swap`;
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  const body = await res.text();
  const blocks = body.split("@font-face").slice(1);
  for (const block of blocks) {
    const weight = /font-weight:\s*(\d+)/.exec(block)?.[1] ?? "400";
    const style = /font-style:\s*(\w+)/.exec(block)?.[1] ?? "normal";
    const src = /src:\s*url\((https:[^)]+)\)/.exec(block)?.[1];
    const range = /unicode-range:\s*([^;]+);/.exec(block)?.[1]?.trim();
    if (!src) continue;
    const bin = Buffer.from(await (await fetch(src, { headers: { "User-Agent": UA } })).arrayBuffer());
    const file = `${fam.slug}-${weight}-${i++}.woff2`;
    await writeFile(`${outDir}/${file}`, bin);
    css += `@font-face{font-family:"${fam.name}";font-style:${style};font-weight:${weight};font-display:swap;src:url(./${file}) format("woff2");`;
    if (range) css += `unicode-range:${range};`;
    css += "}\n";
  }
}

await writeFile(`${outDir}/fonts.css`, css);
console.log("faces", i);
