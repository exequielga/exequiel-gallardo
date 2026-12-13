import { gzipSync } from "node:zlib";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawn } from "node:child_process";

const dir = fileURLToPath(new URL("../dist", import.meta.url));
const host = "127.0.0.1";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function makeServer() {
  return createServer(async (req, res) => {
    const send = (status, type, body) => {
      const headers = {
        "Content-Type": type,
        "X-Content-Type-Options": "nosniff",
        Vary: "Accept-Encoding",
      };
      if (
        type.startsWith("text/") &&
        req.headers["accept-encoding"]?.includes("gzip")
      ) {
        body = gzipSync(body);
        headers["Content-Encoding"] = "gzip";
      }
      res.writeHead(status, headers);
      res.end(req.method === "HEAD" ? undefined : body);
    };
    try {
      const url = new URL(req.url, `http://${host}`);
      let p = resolve(dir, "." + decodeURIComponent(url.pathname));
      if (p !== dir && !p.startsWith(dir + sep)) {
        send(403, "text/plain; charset=utf-8", "Acceso denegado");
        return;
      }
      if ((await stat(p)).isDirectory()) p = resolve(p, "index.html");
      const body = await readFile(p);
      send(200, types[extname(p)] || "application/octet-stream", body);
    } catch {
      const body = await readFile(resolve(dir, "404.html")).catch(
        () => "Página no encontrada",
      );
      send(404, "text/html; charset=utf-8", body);
    }
  });
}

// Prueba el puerto directamente (sin una comprobación previa susceptible a carreras).
function listen(port) {
  return new Promise((resolveListen, reject) => {
    const server = makeServer();
    server.once("error", reject);
    server.listen(port, host, () => {
      server.removeListener("error", reject);
      resolveListen(server);
    });
  });
}

export async function startPreview({
  port = process.env.PORT || 4173,
  onBusy = () => {},
} = {}) {
  const preferred = Number(port);
  if (!Number.isInteger(preferred) || preferred < 0 || preferred > 65535) {
    throw new Error("PORT debe ser un número entero entre 0 y 65535.");
  }
  await stat(resolve(dir, "index.html")).catch(() => {
    throw new Error(
      "No se encuentra dist/index.html. Ejecuta npm run build primero.",
    );
  });
  // Puerto preferido, hasta nueve alternativas, y finalmente un puerto libre del SO.
  const candidates =
    preferred === 0
      ? [0]
      : [
          ...Array.from(
            { length: Math.min(10, 65536 - preferred) },
            (_, i) => preferred + i,
          ),
          0,
        ];
  for (const candidate of candidates) {
    try {
      return await listen(candidate);
    } catch (error) {
      if (error.code !== "EADDRINUSE" || candidate === 0) throw error;
      onBusy(candidate);
    }
  }
}

function openBrowser(url) {
  // La URL es local y se construye exclusivamente con el puerto asignado por Node.
  const [command, args, extra] =
    process.platform === "win32"
      ? [
          "cmd.exe",
          ["/d", "/s", "/c", `start "" "${url}"`],
          { windowsVerbatimArguments: true },
        ]
      : process.platform === "darwin"
        ? ["open", [url], {}]
        : ["xdg-open", [url], {}];
  const child = spawn(command, args, {
    ...extra,
    stdio: "ignore",
    windowsHide: true,
  });
  child.once("error", () =>
    console.warn(`No se pudo abrir el navegador. Abre ${url} manualmente.`),
  );
  child.once("exit", (code) => {
    if (code !== 0)
      console.warn(`Abre ${url} manualmente si el navegador no se inició.`);
  });
  child.unref();
}

async function main() {
  try {
    const server = await startPreview({
      onBusy: (port) =>
        console.log(`Puerto ${port} ocupado; buscando otro disponible...`),
    });
    const url = `http://${host}:${server.address().port}/`;
    server.on("error", (error) => {
      console.error(`Error del servidor: ${error.message}`);
      process.exitCode = 1;
      server.close();
    });
    console.log(
      `\nPortafolio disponible en: ${url}\nPresiona Ctrl+C para detener el servidor.\n`,
    );
    if (process.env.EG_CHECK === "1") {
      const response = await fetch(url);
      if (!response.ok || !(await response.text()).includes("Exequiel"))
        process.exitCode = 1;
      server.close();
    } else if (process.argv.includes("--open")) openBrowser(url);
  } catch (error) {
    console.error(`No fue posible iniciar la vista local: ${error.message}`);
    process.exitCode = 1;
  }
}

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
)
  await main();
