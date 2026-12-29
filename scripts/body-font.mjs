import { existsSync, readFileSync, readdirSync, writeFileSync, watch } from "node:fs";
import { join } from "node:path";
import { Blob, Face } from "harfbuzzjs";
import fontverter from "fontverter";
import subsetFont from "subset-font";

const source = readFileSync("node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-400-normal.woff2");
const output = "src/app/zen-maru-gothic-400.woff2";
const isText = path => /\.(?:[cm]?[jt]sx?|mdx?|json|html|css|txt)$/.test(path);
let previous;

async function generate() {
  const chars = new Set();
  for (const file of readdirSync("src", {recursive: true}).filter(isText)) {
    for (const char of readFileSync(join("src", file), "utf8")) {
      if (char.codePointAt(0) > 127) chars.add(char);
    }
  }
  const text = [...chars].sort().join("");
  if (text === previous) return;
  const font = await subsetFont(source, text, {targetFormat: "woff2"});
  const face = new Face(new Blob(await fontverter.convert(font, "sfnt")));
  const codes = new Set(face.collectUnicodes());
  const missing = [...text].filter(c => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]/u.test(c)
    && !codes.has(c.codePointAt(0)));
  if (missing.length) throw new Error("Zen Maru Gothic に未収録の文字: " + missing.join(""));
  if (!existsSync(output) || !readFileSync(output).equals(font)) writeFileSync(output, font);
  previous = text;
  console.log(`Zen Maru Gothic: ${codes.size} characters, ${font.length} bytes`);
}

await generate();
if (process.argv[2] === "dev" || process.argv.includes("--watch")) {
  let timer;
  let pending = Promise.resolve();
  watch("src", {recursive: true, persistent: process.argv.includes("--watch")}, (_, path) => {
    if (path && !isText(path)) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      pending = pending.then(generate).catch(console.error);
    }, 250);
  });
}
