import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import worker from "../dist/server/index.js";

const host = process.env.HOST ?? "0.0.0.0";
const port = Number(process.env.PORT ?? 3000);
const assetRoot = resolve("dist/client");
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

async function serveAsset(request) {
  const url = new URL(request.url);
  const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  const filePath = resolve(assetRoot, relativePath);
  if (filePath !== assetRoot && !filePath.startsWith(`${assetRoot}${sep}`)) return new Response("Forbidden", { status: 403 });
  try {
    const body = await readFile(filePath);
    return new Response(body, { headers: { "content-type": mimeTypes[extname(filePath)] ?? "application/octet-stream", "cache-control": "no-store" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}

const server = createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url ?? "/", `http://${incoming.headers.host ?? `localhost:${port}`}`);
    const request = new Request(url, { method: incoming.method, headers: incoming.headers });
    const response = url.pathname.startsWith("/assets/") || /\.[a-z0-9]+$/i.test(url.pathname)
      ? await serveAsset(request)
      : await worker.fetch(request, { ASSETS: { fetch: serveAsset } }, { waitUntil() {}, passThroughOnException() {} });
    outgoing.writeHead(response.status, Object.fromEntries(response.headers.entries()));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    outgoing.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    outgoing.end(error instanceof Error ? error.stack : String(error));
  }
});

server.listen(port, host, () => {
  console.log(`CCommand preview running at http://localhost:${port}`);
});
