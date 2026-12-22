import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = path.join(root, ".tmp-halden-shots");
const assetsDir = path.join(tmp, "assets");
const htmlDir = path.join(tmp, "html");
const outDir = path.join(root, "public", "images", "works", "halden-vale");
const agentTools =
  "C:/Users/HomePC/.cursor/projects/c-Users-HomePC-Desktop-Workspace-next-lu-port/agent-tools";
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const htmlOnly = process.argv.includes("--html-only");

const shots = [
  {
    file: path.join(agentTools, "9c0bfb81-982e-422a-8057-b24bed15da37.txt"),
    out: "gallery-lightbox.png",
    width: 893,
    height: 558,
  },
  {
    file: path.join(agentTools, "f84f181d-381e-47af-8b51-947b1bccefe9.txt"),
    out: "floor-plan-linden.png",
    width: 1280,
    height: 368,
  },
  {
    file: path.join(agentTools, "d730ed91-e1fd-48e2-9fb4-6a5df0427758.txt"),
    out: "floor-plan-marina.png",
    width: 416,
    height: 296,
  },
  {
    file: path.join(agentTools, "d59bdc1a-ed9d-4e30-b30a-8b15b643a30b.txt"),
    out: "floor-plan-casa.png",
    width: 416,
    height: 296,
  },
  {
    file: path.join(agentTools, "a3eb966d-edfd-455d-9734-75db54065dc7.txt"),
    out: "floor-plan-canal.png",
    width: 417,
    height: 255,
  },
];

function extractComponent(source) {
  const start = source.indexOf("export default function");
  const markers = [
    "SUPER CRITICAL:",
    "Component descriptions:",
    "Image assets are stored",
    "IMPORTANT: Inform the user",
  ];
  let end = source.length;
  for (const marker of markers) {
    const index = source.indexOf(marker, start);
    if (index !== -1) end = Math.min(end, index);
  }
  return source.slice(start, end);
}

function collectAssets(source) {
  const assets = new Map();
  for (const match of source.matchAll(
    /const (img\w+) = "(http:\/\/localhost:3845\/assets\/[^"]+)";/g,
  )) {
    assets.set(match[1], match[2]);
  }
  return assets;
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to download ${url}: ${res.status}`);
  }
  await pipeline(res.body, createWriteStream(dest));
}

function jsxToHtml(jsx, assetMap) {
  let html = jsx
    .replace(/^[\s\S]*?return \(\s*/, "")
    .replace(/\s*\);\s*\}\s*$/, "");

  html = html.replace(/className=/g, "class=");
  html = html.replace(
    /style=\{\{\s*fontVariationSettings:\s*'"wdth" 100'\s*\}\}/g,
    'style="font-variation-settings: \'wdth\' 100"',
  );
  html = html.replace(/src=\{(img\w+)\}/g, (_, name) => {
    const file = assetMap.get(name);
    if (!file) throw new Error(`Missing asset ${name}`);
    return `src="${file}"`;
  });
  html = html.replace(/\sdata-node-id="[^"]*"/g, "");
  html = html.replace(/\sdata-name="[^"]*"/g, "");
  html = html.replace(
    /<(div|p|span|section)([^>]*?)\s*\/>/g,
    "<$1$2></$1>",
  );
  return html;
}

function wrapHtml(inner, width, height) {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <link rel="stylesheet" href="../shots.css" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Momo+Trust+Display&display=swap" rel="stylesheet" />
    <style>
      html, body { margin: 0; padding: 0; width: ${width}px; height: ${height}px; overflow: hidden; background: #fff; }
      [class*="Instrument_Sans"] { font-family: "Instrument Sans", sans-serif !important; }
      [class*="Momo_Trust"] { font-family: "Momo Trust Display", serif !important; }
    </style>
  </head>
  <body>
    <div style="width:${width}px;height:${height}px;position:relative;overflow:hidden;">
      ${inner}
    </div>
  </body>
</html>`;
}

function runChrome(htmlPath, pngPath, width, height) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=2",
        `--window-size=${width},${height}`,
        "--virtual-time-budget=12000",
        `--screenshot=${pngPath}`,
        `file:///${htmlPath.replaceAll("\\", "/")}`,
      ],
      { stdio: "inherit" },
    );
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Chrome exited with ${code} for ${pngPath}`));
    });
  });
}

await mkdir(assetsDir, { recursive: true });
await mkdir(htmlDir, { recursive: true });
await mkdir(outDir, { recursive: true });

const downloaded = new Map();

for (const shot of shots) {
  const raw = await readFile(shot.file, "utf8");
  const source = extractComponent(raw);
  const assets = collectAssets(raw);
  const localMap = new Map();

  for (const [name, url] of assets) {
    const filename = path.basename(new URL(url).pathname);
    const dest = path.join(assetsDir, filename);
    if (!downloaded.has(filename)) {
      await download(url, dest);
      downloaded.set(filename, dest);
    }
    localMap.set(name, `../assets/${filename}`);
  }

  const html = jsxToHtml(source, localMap);
  const htmlPath = path.join(htmlDir, shot.out.replace(".png", ".html"));
  await writeFile(htmlPath, wrapHtml(html, shot.width, shot.height));
  console.log(`wrote ${path.basename(htmlPath)}`);

  if (!htmlOnly) {
    const pngPath = path.join(outDir, shot.out);
    await runChrome(htmlPath, pngPath, shot.width, shot.height);
    console.log(`wrote ${shot.out}`);
  }
}

console.log(`downloaded ${downloaded.size} assets`);
