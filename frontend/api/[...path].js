import { Buffer } from "node:buffer";
import process from "node:process";

const hopByHopHeaders = new Set([
  "connection",
  "content-length",
  "host",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
]);

async function readBody(req) {
  if (req.body !== undefined) {
    if (Buffer.isBuffer(req.body) || typeof req.body === "string") {
      return req.body;
    }
    return JSON.stringify(req.body);
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.from(chunk));
  }
  return chunks.length ? Buffer.concat(chunks) : undefined;
}

export default async function handler(req, res) {
  const backendBase = process.env.BACKEND_URL?.replace(/\/+$/, "");
  if (!backendBase) {
    return res.status(503).json({ error: "Backend proxy is not configured" });
  }

  let target;
  try {
    target = new URL(req.url, `${backendBase}/`);
    if (!["http:", "https:"].includes(target.protocol)) {
      return res.status(500).json({ error: "Invalid backend URL configuration" });
    }
  } catch {
    return res.status(500).json({ error: "Invalid backend URL configuration" });
  }

  try {
    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers)) {
      if (!hopByHopHeaders.has(name.toLowerCase()) && value !== undefined) {
        headers.set(name, Array.isArray(value) ? value.join(", ") : value);
      }
    }

    const method = req.method || "GET";
    const body = ["GET", "HEAD"].includes(method) ? undefined : await readBody(req);
    const response = await fetch(target, {
      method,
      headers,
      body,
      redirect: "manual",
    });

    for (const [name, value] of response.headers) {
      if (!hopByHopHeaders.has(name.toLowerCase()) && name.toLowerCase() !== "set-cookie") {
        res.setHeader(name, value);
      }
    }
    const cookies = response.headers.getSetCookie?.();
    if (cookies?.length) {
      res.setHeader("set-cookie", cookies);
    } else {
      const cookie = response.headers.get("set-cookie");
      if (cookie) res.setHeader("set-cookie", cookie);
    }

    res.statusCode = response.status;
    const responseBody = await response.arrayBuffer();
    return res.end(Buffer.from(responseBody));
  } catch (error) {
    console.error("[api-proxy] Backend request failed:", error);
    if (!res.headersSent) {
      return res.status(502).json({ error: "Unable to reach the backend service" });
    }
    return res.end();
  }
}
