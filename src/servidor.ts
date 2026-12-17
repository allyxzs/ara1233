import { createServer, type Server } from "node:http";
import { demo } from "./demo.ts";
import { plan } from "./core.ts";
import { paginaHtml } from "./pagina.ts";
export const PORT = 12330;
export function createAppServer(): Server {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => { res.writeHead(code, { "Content-Type": type }); res.end(body); };
    if (req.method === "GET" && req.url === "/") return send(200, "text/html; charset=utf-8", paginaHtml());
    if (req.method === "GET" && req.url === "/api/health") return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1233", porta: PORT }));
    if (req.method === "GET" && req.url === "/api/demo") return send(200, "application/json", JSON.stringify(demo()));
    if (req.method === "POST" && req.url === "/api/plan") {
      let body = ""; req.on("data", c => body += c);
      req.on("end", () => { try { send(200, "application/json", JSON.stringify(plan(JSON.parse(body)))); }
        catch (e) { send(400, "application/json", JSON.stringify({ error: String((e as Error).message) })); } });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  createAppServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 1233 Factory Quality Assistant at http://127.0.0.1:${PORT}`));
}
