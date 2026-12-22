import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tmp = path.join(root, ".tmp-alawee-shots");
const assetsDir = path.join(tmp, "assets");
const htmlDir = path.join(tmp, "html");
const outDir = path.join(root, "public", "images", "works", "alawee");
const agentTools =
  "C:/Users/HomePC/.cursor/projects/c-Users-HomePC-Desktop-Workspace-next-lu-port/agent-tools";
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const htmlOnly = process.argv.includes("--html-only");
const shotsOnly = process.argv.includes("--shots-only");
const onlyNew = process.argv.includes("--new-only");

const shots = [
  {
    file: path.join(agentTools, "ad1d57f3-e83c-4474-a3b7-b62fdaeb53f5.txt"),
    nodeId: "318:7688",
    out: "p3-new-schedule.png",
  },
  {
    file: path.join(agentTools, "ad1d57f3-e83c-4474-a3b7-b62fdaeb53f5.txt"),
    nodeId: "318:7758",
    out: "p4-review-confirm.png",
  },
  {
    file: path.join(agentTools, "c96a8d7a-f0ae-4a2c-aa98-8aeea00a5bfe.txt"),
    nodeId: "318:7856",
    out: "s1-student-home.png",
  },
  {
    file: path.join(agentTools, "c96a8d7a-f0ae-4a2c-aa98-8aeea00a5bfe.txt"),
    nodeId: "318:7935",
    out: "p5-schedules.png",
  },
  {
    file: path.join(agentTools, "66f3dcf3-ad53-446c-ac30-52d56f3ac6e0.txt"),
    nodeId: "318:8010",
    out: "s2-ask-extra.png",
  },
  {
    file: path.join(agentTools, "9a8d053d-482c-4ff0-b3e2-8f6606b92d49.txt"),
    nodeId: "318:8155",
    out: "p7-extra-request.png",
  },
  {
    file: path.join(agentTools, "9a007323-d91b-4be1-88fc-db53fbb64ccb.txt"),
    nodeId: "318:8202",
    out: "x1-balance-low.png",
  },
  {
    file: path.join(agentTools, "9a007323-d91b-4be1-88fc-db53fbb64ccb.txt"),
    nodeId: "318:8229",
    out: "x2-upkeep-delayed.png",
  },
  {
    file: path.join(agentTools, "bdba3faa-00d5-4966-a919-88d79b4077fd.txt"),
    nodeId: "318:8309",
    out: "x3-parent-first-time.png",
    width: 177,
    height: 383,
    isNew: true,
  },
  {
    file: path.join(agentTools, "383eb52f-4ea6-40b8-bfdc-0060720b7740.txt"),
    nodeId: "318:8414",
    out: "p1-parent-home.png",
    width: 177,
    height: 383,
    isNew: true,
  },
  {
    file: path.join(agentTools, "3c803b9f-9949-4af8-8b08-b61abede0b8d.txt"),
    nodeId: "318:8484",
    out: "p2-new-schedule-who.png",
    width: 177,
    height: 383,
    isNew: true,
  },
  {
    file: path.join(agentTools, "db37cd04-b469-4389-877d-b959e7d2a615.txt"),
    nodeId: "318:8793",
    out: "p6-schedule-detail.png",
    width: 177,
    height: 383,
    isNew: true,
  },
];

const activeShots = onlyNew ? shots.filter((shot) => shot.isNew) : shots;

function collectAssets(source) {
  const assets = new Map();
  for (const match of source.matchAll(
    /const (img\w+) = "(http:\/\/localhost:3845\/assets\/[^"]+)";/g,
  )) {
    assets.set(match[1], match[2]);
  }
  return assets;
}

function extractNode(source, nodeId) {
  const marker = `data-node-id="${nodeId}"`;
  const markerIndex = source.indexOf(marker);
  if (markerIndex === -1) {
    throw new Error(`Missing node ${nodeId}`);
  }
  const start = source.lastIndexOf("<div", markerIndex);
  if (start === -1) {
    throw new Error(`Missing opening tag for ${nodeId}`);
  }

  let i = start;
  let depth = 0;
  while (i < source.length) {
    const nextOpen = source.indexOf("<div", i);
    const nextClose = source.indexOf("</div>", i);
    const nextSelf = source.indexOf("/>", i);
    if (nextClose === -1) {
      throw new Error(`Unclosed node ${nodeId}`);
    }

    const openIsNext =
      nextOpen !== -1 &&
      nextOpen < nextClose &&
      (nextSelf === -1 || nextOpen < nextSelf);
    const selfIsNext =
      nextSelf !== -1 &&
      nextSelf < nextClose &&
      (nextOpen === -1 || nextSelf < nextOpen);

    if (openIsNext) {
      const tagEnd = source.indexOf(">", nextOpen);
      if (tagEnd === -1) throw new Error(`Bad tag in ${nodeId}`);
      if (source[tagEnd - 1] === "/") {
        i = tagEnd + 1;
        continue;
      }
      depth += 1;
      i = tagEnd + 1;
      continue;
    }

    if (selfIsNext && source.lastIndexOf("<", nextSelf) > nextClose) {
      i = nextSelf + 2;
      continue;
    }

    depth -= 1;
    i = nextClose + 6;
    if (depth === 0) {
      return source.slice(start, i);
    }
  }

  throw new Error(`Failed to extract ${nodeId}`);
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to download ${url}: ${res.status}`);
  }
  await pipeline(res.body, createWriteStream(dest));
}

function jsxToHtml(jsx, assetMap) {
  let html = jsx;
  html = html.replace(/\{\s*`([\s\S]*?)`\s*\}/g, "$1");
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
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>
      html, body { margin: 0; padding: 0; width: ${width}px; height: ${height}px; overflow: hidden; background: #fff; }
      [class*="Plus_Jakarta"] { font-family: "Plus Jakarta Sans", sans-serif !important; }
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

if (!shotsOnly) {
  for (const shot of activeShots) {
    const raw = await readFile(shot.file, "utf8");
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

    const html = jsxToHtml(extractNode(raw, shot.nodeId), localMap);
    const htmlPath = path.join(htmlDir, shot.out.replace(".png", ".html"));
    await writeFile(
      htmlPath,
      wrapHtml(html, shot.width ?? 295, shot.height ?? 639),
    );
    console.log(`html ${shot.out}`);
  }
}

if (!htmlOnly) {
  for (const shot of activeShots) {
    const htmlPath = path.join(htmlDir, shot.out.replace(".png", ".html"));
    const pngPath = path.join(outDir, shot.out);
    await runChrome(htmlPath, pngPath, shot.width ?? 295, shot.height ?? 639);
    console.log(`wrote ${shot.out}`);
  }
}

console.log(`downloaded ${downloaded.size} assets`);
