import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const port = Number(process.argv[2] ?? 3000);
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

if (!existsSync(resolve(root, "index.html"))) {
  console.error("Run npm.cmd run build before starting the production preview.");
  process.exit(1);
}

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let url;
  let pathname;
  try {
    url = new URL(request.url, "http://127.0.0.1");
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  const target = resolve(root, `.${pathname}`);
  if (target !== root && !target.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }

  let file = target;
  let status = 200;
  try {
    const info = await stat(file);
    if (info.isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
        return;
      }
      file = resolve(file, "index.html");
    }
    if (!(await stat(file)).isFile()) throw new Error("Missing file");
  } catch {
    status = 404;
    file = resolve(root, "404.html");
  }
  const stream = request.method === "GET" ? createReadStream(file) : null;
  stream?.on("error", () => response.destroy());
  response.writeHead(status, { "Content-Type": contentTypes[extname(file)] ?? "application/octet-stream" });
  if (stream) stream.pipe(response);
  else response.end();
}).listen(port, "127.0.0.1", () => {
  console.log(`Local preview: http://127.0.0.1:${port}/`);
});
