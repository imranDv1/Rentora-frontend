import { NextResponse, type NextRequest, connection } from "next/server";
import { and, desc, eq, isNull, or } from "drizzle-orm";
import { db } from "../../../lib/db";
import { notification } from "../../../lib/db/app-schema";
import { getRequestSession } from "../../../lib/session";

export async function GET(request: NextRequest) {
  await connection();
  const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const email = session.user.email.toLowerCase();
  const rows = await db
    .select()
    .from(notification)
    .where(
      or(
        eq(notification.userId, session.user.id),
        eq(notification.email, email),
      ),
    )
    .orderBy(desc(notification.createdAt))
    .limit(50);

  const unreadCount = rows.filter((row) => !row.readAt).length;

  const res = NextResponse.json({ notifications: rows, unreadCount });
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function PATCH(request: NextRequest) {
  const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const email = session.user.email.toLowerCase();
  const now = new Date();

  if (body && typeof body === "object" && typeof (body as { id?: unknown }).id === "string") {
    const [row] = await db
      .update(notification)
      .set({ readAt: now })
      .where(
        and(
          eq(notification.id, (body as { id: string }).id),
          or(
            eq(notification.userId, session.user.id),
            eq(notification.email, email),
          ),
        ),
      )
      .returning();
    return NextResponse.json(row ?? { ok: true });
  }

  // No id: mark everything as read.
  await db
    .update(notification)
    .set({ readAt: now })
    .where(
      and(
        isNull(notification.readAt),
        or(
          eq(notification.userId, session.user.id),
          eq(notification.email, email),
        ),
      ),
    );

  return NextResponse.json({ ok: true });
}
