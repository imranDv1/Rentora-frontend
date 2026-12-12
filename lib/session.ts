import { eq } from "drizzle-orm";
import { adminEmails, landlordEmails, auth } from "./auth";
import { db } from "./db";
import * as schema from "./db/schema";

export function getRequestSession(headers: Headers) {
  return auth.api.getSession({ headers });
}

export type AdminResult =
  | {
      ok: true;
      session: NonNullable<Awaited<ReturnType<typeof getRequestSession>>>;
    }
  | { ok: false; status: 401 | 403; error: string };

export async function requireAdmin(headers: Headers): Promise<AdminResult> {
  const session = await getRequestSession(headers);

  if (!session?.user) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  const role = (session.user as { role?: string | null }).role;

  if (role === "admin") {
    return { ok: true, session };
  }

  const email = session.user.email.toLowerCase();
  let promote = adminEmails().includes(email);

  if (!promote) {
    try {
      const existingAdmin = await db
        .select({ id: schema.user.id })
        .from(schema.user)
        .where(eq(schema.user.role, "admin"))
        .limit(1);
      promote = existingAdmin.length === 0;
    } catch (error) {
      console.error("Could not check for an existing admin", error);
    }

    if (!promote) {
      return { ok: false, status: 403, error: "Forbidden" };
    }
  }

  await db
    .update(schema.user)
    .set({ role: "admin" })
    .where(eq(schema.user.id, session.user.id));

  return { ok: true, session };
}

export async function requireLandlord(headers: Headers): Promise<AdminResult> {
  const session = await getRequestSession(headers);

  if (!session?.user) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }

  const role = (session.user as { role?: string | null }).role;

  // Admins may also use the landlord dashboard.
  if (role === "landlord" || role === "admin") {
    return { ok: true, session };
  }

  const email = session.user.email.toLowerCase();

  // Emails listed in LANDLORD_EMAILS are promoted on first landlord access.
  if (landlordEmails().includes(email)) {
    await db
      .update(schema.user)
      .set({ role: "landlord" })
      .where(eq(schema.user.id, session.user.id));

    return { ok: true, session };
  }

  return { ok: false, status: 403, error: "Forbidden" };
}