import { NextResponse, type NextRequest } from "next/server";
import { and, eq, isNull, or } from "drizzle-orm";
import { db } from "../../../../lib/db";
import * as schema from "../../../../lib/db/schema";
import { getRequestSession } from "../../../../lib/session";

// Lets a signed-in renter choose the landlord role from the signup flow,
// account page, landlord dashboard, or footer. Security rules:
// - Caller must be signed in; the account being upgraded is always the
//   session owner, never an id supplied by the client.
// - The request must be same-origin and explicitly confirmed in the body.
// - The current role is re-checked in the database (not trusted from the
//   session cookie), admins are never demoted, banned accounts are blocked,
//   and the only transition allowed is user -> landlord, applied atomically.
function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    const originUrl = new URL(origin);
    const host = request.headers.get("host");
    if (host && originUrl.host === host) return true;

    const configured =
      process.env.NEXT_PUBLIC_APP_URL ?? process.env.BETTER_AUTH_URL;
    if (configured) {
      try {
        return originUrl.origin === new URL(configured).origin;
      } catch {
        return false;
      }
    }

    return false;
  } catch {
    return false;
  }
}

function json(body: Record<string, unknown>, status = 200) {
  const res = NextResponse.json(body, { status });
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return json({ error: "Invalid request origin." }, 403);
  }

  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body !== "object" ||
    (body as { confirm?: unknown }).confirm !== true
  ) {
    return json({ error: "Confirmation is required." }, 400);
  }

  const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return json({ error: "Unauthorized" }, 401);
  }

  const [current] = await db
    .select({
      role: schema.user.role,
      banned: schema.user.banned,
    })
    .from(schema.user)
    .where(eq(schema.user.id, session.user.id))
    .limit(1);

  if (!current) {
    return json({ error: "Unauthorized" }, 401);
  }

  if (current.banned) {
    return json({ error: "This account cannot change role." }, 403);
  }

  // Admins are never demoted, and landlords stay landlords.
  if (current.role === "admin") return json({ role: "admin" });
  if (current.role === "landlord") return json({ role: "landlord" });

  if (current.role !== "user" && current.role !== null) {
    return json({ error: "This account cannot change role." }, 403);
  }

  // Atomic transition: only succeeds if the row is still a renter, so a
  // concurrent promotion to admin can never be overwritten.
  const [updated] = await db
    .update(schema.user)
    .set({ role: "landlord" })
    .where(
      and(
        eq(schema.user.id, session.user.id),
        or(eq(schema.user.role, "user"), isNull(schema.user.role)),
      ),
    )
    .returning({ id: schema.user.id, role: schema.user.role });

  if (updated) return json({ role: "landlord" });

  // Lost a race with another role change — report the now-current role.
  const [latest] = await db
    .select({ role: schema.user.role })
    .from(schema.user)
    .where(eq(schema.user.id, session.user.id))
    .limit(1);

  return json({ role: latest?.role ?? "user" });
}
