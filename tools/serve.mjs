import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

const root = resolve(process.cwd(), "out");
const port = Number(process.env.PORT || 4173);

const mimeTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".map", "application/json; charset=utf-8"],
  [".md", "text/markdown; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".txt", "text/plain; charset=utf-8"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".xml", "application/xml; charset=utf-8"],
]);

function safePath(pathname) {
  const decoded = decodeURIComponent(pathname);
  const clean = normalize(decoded).replace(/^([/\\]|\.\.(?:[/\\]|$))+/, "");
  const full = resolve(join(root, clean || "index.html"));

  if (full !== root && !full.startsWith(root + sep)) {
    return null;
  }

  return full;
}

async function findTarget(pathname) {
  const base = safePath(pathname);

  if (!base) {
    return null;
  }

  const candidates = [base];

  if (!extname(base)) {
    candidates.push(`${base}.html`);
  }

  candidates.push(join(base, "index.html"));

  for (const candidate of candidates) {
    const info = await stat(candidate).catch(() => null);
    if (info?.isFile()) {
      return candidate;
    }
  }

  return null;
}

const rootInfo = await stat(root).catch(() => null);

if (!rootInfo?.isDirectory()) {
  console.error("Build output not found. Run `npm run build` before `npm run serve`.");
  process.exit(1);
}

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  const target = await findTarget(pathname).catch(() => null);

  if (!target) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    return;
  }

  const body = await readFile(target).catch(() => null);

  if (!body) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
    return;
  }

  const type = mimeTypes.get(extname(target).toLowerCase()) || "application/octet-stream";
  response.writeHead(200, { "Content-Type": type }).end(body);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Next.js static export running at http://127.0.0.1:${port}/`);
});
