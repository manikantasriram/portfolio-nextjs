import { randomBytes } from "node:crypto";

export const dynamic = "force-static";

// IndexNow fetches the public proof at keyLocation. Rotate it once per export.
export function GET() {
  return new Response(randomBytes(24).toString("hex"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
