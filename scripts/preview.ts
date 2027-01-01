import { createServer } from "node:http";
import compression from "compression";
import sirv from "sirv";
import config from "../vercel.json" with { type: "json" };

export function preview() {
  const compress = compression();
  const serve = sirv("out", { extensions: ["html"], dotfiles: true });
  return createServer((req, res) => {
    const url = req.url ?? "/";
    for (const { key, value } of config.headers[0].headers) {
      // WebKit would upgrade local assets to HTTPS on this HTTP-only loopback server.
      if (key === "Strict-Transport-Security") continue;
      res.setHeader(key, value.replace("; upgrade-insecure-requests", ""));
    }
    if (url.startsWith("/_next/static/")) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    }
    for (const rule of config.headers.slice(1)) {
      if (new RegExp("^" + rule.source + "$").test(url.split("?")[0])) {
        for (const { key, value } of rule.headers) res.setHeader(key, value);
      }
    }
    compress(req as Parameters<typeof compress>[0], res as Parameters<typeof compress>[1], () => serve(req, res));
  });
}

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 4173);
  preview().listen(port, "127.0.0.1", () => console.log("Preview at http://127.0.0.1:" + port));
}
