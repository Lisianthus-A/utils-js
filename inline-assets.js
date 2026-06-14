import { readFileSync, writeFileSync, rmSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, "dist");
const htmlPath = resolve(distDir, "index.html");

let html = readFileSync(htmlPath, "utf-8");

// Inline CSS: <link rel="stylesheet" ... href="...">
html = html.replace(
  /<link\s+[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/gi,
  (match, href) => {
    const cssPath = resolve(distDir, href.replace(/^\.\//, ""));
    const css = readFileSync(cssPath, "utf-8");
    return `<style>${css}</style>`;
  }
);

// Inline JS: <script ... src="..."> → move to end of <body>
let inlineScript = "";
html = html.replace(
  /<script\s+[^>]*src="([^"]+)"[^>]*><\/script>/gi,
  (match, src) => {
    const jsPath = resolve(distDir, src.replace(/^\.\//, ""));
    inlineScript = readFileSync(jsPath, "utf-8");
    return "";
  }
);
if (inlineScript) {
  html = html.replace("</body>", `<script>${inlineScript}</script></body>`);
}

// Write inline image assets as base64 data URIs (favicon etc.)
// The favicon is ./images/bosses.png - inline it as well for completeness
html = html.replace(
  /<link\s+[^>]*id="favicon"[^>]*href="([^"]+)"[^>]*\/?>/gi,
  (match, href) => {
    const imgPath = resolve(distDir, href.replace(/^\.\//, ""));
    try {
      const img = readFileSync(imgPath);
      const ext = imgPath.split(".").pop().toLowerCase();
      const mime = ext === "png" ? "image/png" : `image/${ext}`;
      const b64 = img.toString("base64");
      return match.replace(href, `data:${mime};base64,${b64}`);
    } catch {
      return match;
    }
  }
);

writeFileSync(htmlPath, html, "utf-8");

// Clean up now-unnecessary files
const assetsDir = resolve(distDir, "assets");
if (existsSync(assetsDir)) {
  rmSync(assetsDir, { recursive: true, force: true });
}

console.log("✅ Inlined all assets into dist/index.html");
