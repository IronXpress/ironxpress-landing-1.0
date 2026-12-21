// Builds a static, single-page preview of the Next.js landing page (no Next.js needed).
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const esbuild = require(process.env.ESBUILD || "esbuild");
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const out = path.join(here, "dist");
fs.mkdirSync(out, { recursive: true });
const nodePaths = (process.env.NODE_PATH || "").split(":").filter(Boolean);
const common = {
  bundle: true,
  jsx: "automatic",
  nodePaths,
  alias: { "@": root, ...(process.env.REACT_DIR ? { react: path.join(process.env.REACT_DIR, "react"), "react-dom": path.join(process.env.REACT_DIR, "react-dom") } : {}) },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
  logOverride: { "unsupported-directive": "silent" },
};

await esbuild.build({ ...common, entryPoints: [path.join(here, "server.tsx")], platform: "node", format: "cjs", outfile: path.join(out, "server.cjs") });
await esbuild.build({ ...common, entryPoints: [path.join(here, "client.tsx")], platform: "browser", format: "iife", target: "es2019", outfile: path.join(out, "app.js") });

const { render } = require(path.join(out, "server.cjs"));
const html = render();
const css = fs.readFileSync(path.join(root, "app/globals.css"), "utf8");
const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>IronXpress landing page</title>
<meta name="claude:search" content="A preview of the IronXpress landing page: an ironing pickup and delivery service in Hyderabad. Deep navy page with a vivid orange iron, rising steam, a scroll-driven wrinkle-to-crisp scene, live tracking phone mock-up, prices, service areas and FAQ. Built as a Next.js site.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<style>:root{--font-display:"Space Grotesk";--font-body:"Inter"}
${css}</style>
</head>
<body>
<div id="root">${html}</div>
<script src="app.js"></script>
</body>
</html>
`;
fs.writeFileSync(path.join(out, "index.html"), page);
fs.copyFileSync(path.join(root, "public/favicon.svg"), path.join(out, "favicon.svg"));
console.log("preview written to", out);
