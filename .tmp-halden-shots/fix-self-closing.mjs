import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const htmlDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "html");
const files = (await readdir(htmlDir)).filter((file) => file.endsWith(".html"));

for (const file of files) {
  const filePath = path.join(htmlDir, file);
  const source = await readFile(filePath, "utf8");
  const next = source.replace(
    /<(div|p|span|section)([^>]*?)\s*\/>/g,
    "<$1$2></$1>",
  );
  await writeFile(filePath, next);
  console.log(file);
}
