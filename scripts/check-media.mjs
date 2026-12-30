// Validate local gallery media without downloading YouTube content or requiring a running server.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const files = [];
function walk(dir) {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (/\.(tsx?|css)$/.test(path)) files.push(path);
  }
}
walk("app");
walk("components");

const missing = new Set();
const check = (path) => {
  if (path === "/favicon.ico" && existsSync(join(root, "app", "favicon.ico"))) return;
  if (!existsSync(join(root, "public", decodeURIComponent(path.slice(1))))) missing.add(path);
};

// Static media URLs in the actual source files.
for (const file of files) {
  const source = readFileSync(join(root, file), "utf8");
  for (const match of source.matchAll(/["'](\/[^"'\r\n]*?\.(?:png|jpe?g|webp|mp4|svg|ico))["']/g)) {
    if (!match[1].includes("${")) check(match[1]);
  }
}

// Dynamic geography URLs: both full-size and preview versions, including homepage frames.
for (const file of ["components/works/GeographyThumbnails.tsx", "components/works/FeaturedThumbnailSlideshow.tsx"]) {
  const source = readFileSync(join(root, file), "utf8");
  for (const match of source.matchAll(/slug: "([^"]+)"/g)) {
    for (const variant of ["preview", "full"]) check("/media/works/geography-thumbnails/" + variant + "/" + match[1] + ".webp");
  }
}

// Shorts preview names must match the full video names, so swapping a file is easy to audit.
const shorts = readFileSync(join(root, "components/works/ShortVideos.tsx"), "utf8");
for (const match of shorts.matchAll(/preview: "\/media\/works\/shorts\/previews\/([^"]+)",\s*video: "\/media\/works\/shorts\/full\/([^"]+)"/g)) {
  if (match[1] !== match[2]) missing.add("Unmatched short pair: " + match[1] + " / " + match[2]);
}

if (missing.size) {
  console.error("Missing or unmatched media:\n" + [...missing].join("\n"));
  process.exitCode = 1;
} else {
  console.log("All local media references and preview/full pairs passed.");
}
