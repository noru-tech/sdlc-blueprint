import { createServer } from "node:http";
import { summarizeTicket } from "./ai/summarizer.mjs";

const SECURITY_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
};

function sendJson(res, status, payload) {
  res.writeHead(status, SECURITY_HEADERS);
  res.end(`${JSON.stringify(payload)}\n`);
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

export function createAppServer() {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");

    if (req.method === "GET" && url.pathname === "/health") {
      return sendJson(res, 200, { status: "ok", service: "sdlc-blueprint" });
    }

    if (req.method === "POST" && url.pathname === "/api/v1/tickets/summarize") {
      try {
        const body = await readJsonBody(req);
        if (typeof body.subject !== "string" || body.subject.trim().length === 0) {
          return sendJson(res, 400, { error: "subject is required" });
        }
        if (typeof body.body !== "string" || body.body.trim().length === 0) {
          return sendJson(res, 400, { error: "body is required" });
        }
        const result = await summarizeTicket({
          subject: body.subject.trim().slice(0, 200),
          body: body.body.trim().slice(0, 4000),
        });
        return sendJson(res, 200, { data: result });
      } catch (error) {
        if (error.message === "BODY_TOO_LARGE") {
          return sendJson(res, 413, { error: "request payload too large" });
        }
        if (error.message === "INVALID_JSON") {
          return sendJson(res, 400, { error: "invalid JSON body" });
        }
        return sendJson(res, 500, { error: "unable to summarize ticket" });
      }
    }

    return sendJson(res, 404, { error: "not found" });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 8080);
  createAppServer().listen(port, "0.0.0.0", () => {
    process.stdout.write(`sdlc-blueprint listening on :${port}\n`);
  });
}
