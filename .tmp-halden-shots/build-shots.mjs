import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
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
const chrome =
  "C:/Program Files/Google/Chrome/Application/chrome.exe";

const shots = [
  {
    file: path.join(agentTools, "ae34cb67-2f15-48ff-9b6f-2d094e31457d.txt"),
    out: "listings-list.png",
    width: 415,
    height: 640,
  },
  {
    file: path.join(agentTools, "9ec45246-d58f-4bfb-bdea-d75d7ac7481f.txt"),
    out: "listings-grid.png",
    width: 415,
    height: 640,
    stripPad: true,
  },
  {
    file: path.join(agentTools, "46d28f50-721b-4fea-b442-9ad8ebc161ae.txt"),
    out: "listings-empty.png",
    width: 415,
    height: 573,
  },
  {
    file: path.join(agentTools, "bcf05c47-deaa-4e3c-8474-7787f960b743.txt"),
    out: "listings-mobile.png",
    width: 293,
    height: 633,
  },
  {
    file: path.join(agentTools, "3cfd3044-6e37-45d5-b047-ef98d7c5cf04.txt"),
    out: "listings-filters.png",
    width: 293,
    height: 633,
  },
  {
    file: path.join(agentTools, "66bee8e5-87f2-4eed-bd24-24a582b1e0e4.txt"),
    out: "property-mobile.png",
    width: 293,
    height: 633,
  },
  {
    file: path.join(agentTools, "b94536d4-88d4-4a5d-8841-8b5a5636edd7.txt"),
    out: "gallery-mobile.png",
    width: 293,
    height: 633,
  },
  {
    file: path.join(agentTools, "9dfb20d3-f30a-4d91-a5b5-4e79f814a512.txt"),
    out: "property-detail.png",
    width: 720,
    height: 900,
  },
  {
    file: path.join(agentTools, "300dc818-e5af-4816-bae6-cf12eac674b8.txt"),
    out: "booking-error.png",
    width: 420,
    height: 893,
  },
  {
    file: path.join(agentTools, "66a76d19-39f4-4c11-91fa-2432512b3b6a.txt"),
    out: "booking-sent.png",
    width: 420,
    height: 562,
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

  let html = jsxToHtml(source, localMap);
  if (shot.stripPad) {
    html = html.replace("pl-[17px] ", "");
  }

  const htmlPath = path.join(htmlDir, shot.out.replace(".png", ".html"));
  await writeFile(htmlPath, wrapHtml(html, shot.width, shot.height));
  const pngPath = path.join(outDir, shot.out);
  await runChrome(htmlPath, pngPath, shot.width, shot.height);
  console.log(`wrote ${shot.out}`);
}

await copyFile(
  path.join(outDir, "listings-list.png"),
  path.join(tmp, "listings-list.copy.png"),
);
console.log(`downloaded ${downloaded.size} assets`);
