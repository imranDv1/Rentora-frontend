/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, type NextRequest, connection } from "next/server";
import { eq, desc, and } from "drizzle-orm";
import { db } from "../../../lib/db";
import { favorite, property } from "../../../lib/db/app-schema";
import { getRequestSession } from "../../../lib/session";
import { toProperty } from "../../../lib/property-payload";



export async function GET(request: NextRequest) {
  await connection();
    const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
    const rows = await db
    .select({ property })
    .from(favorite)
    .innerJoin(property, eq(favorite.propertyId, property.id))
    .where(
      and(
        eq(favorite.userId, session.user.id),
        eq(property.status, "published"),
      ),
    )
    .orderBy(desc(favorite.createdAt));

  const res = NextResponse.json({
    ids: rows.map((r) => r.property.id),
    properties: rows.map((r) => toProperty(r.property)),
  });
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function POST(request: NextRequest) {
    const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  const propertyId =
    body && typeof body === "object" && typeof (body as any).propertyId === "string"
      ? (body as any).propertyId
      : "";

  if (!propertyId) {
    return NextResponse.json({ error: "propertyId is required" }, { status: 400 });
  }

    const [existingProperty] = await db
    .select({ id: property.id })
    .from(property)
    .where(eq(property.id, propertyId))
    .limit(1);

  if (!existingProperty) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  await db
    .insert(favorite)
    .values({ id: crypto.randomUUID(), userId: session.user.id, propertyId })
    .onConflictDoNothing();

  return NextResponse.json({ saved: true });
}
