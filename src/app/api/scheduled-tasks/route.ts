import { createHash, timingSafeEqual } from "node:crypto";

/** Called by a Hostinger scheduled task. Store operations that run on a schedule go here. */
export async function POST(request: Request) {
  if (!isAuthorized(request)) return Response.json({ error: "Unauthorized" }, { status: 401 });

  return Response.json({ ok: true });
}

function isAuthorized(request: Request): boolean {
  const secret = process.env.SCHEDULED_TASKS_SECRET;
  if (!secret) throw new Error("SCHEDULED_TASKS_SECRET is not set. See docs/deployment.md.");

  // Comparing hashes in constant time does not reveal how much of a guess was right.
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(
    hash(request.headers.get("authorization") ?? ""),
    hash(`Bearer ${secret}`),
  );
}
