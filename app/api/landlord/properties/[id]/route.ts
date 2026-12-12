import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../../../lib/db";
import { property } from "../../../../../lib/db/app-schema";
import { requireLandlord } from "../../../../../lib/session";
import {
  buildPropertyRecord,
  PropertyInputError,
  toProperty,
} from "../../../../../lib/property-payload";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const result = await requireLandlord(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const user = result.session.user;
  const { id } = await params;
  const [existing] = await db
    .select()
    .from(property)
    .where(eq(property.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 });
  }

  if (
    existing.landlord.userId !== user.id &&
    existing.landlord.email?.toLowerCase() !== user.email.toLowerCase()
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (existing.status !== "pending") {
    return NextResponse.json(
      { error: "Only pending listings can be edited. Contact Rentora to update a live listing." },
      { status: 403 },
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  try {
    const record = buildPropertyRecord(body, existing);
    const submittedLandlord = (body as { landlord?: { phone?: unknown } }).landlord;

    const [row] = await db
      .update(property)
      .set({
        ...record,
        id: existing.id,
        featured: false,
        landlord: {
          ...existing.landlord,
          userId: existing.landlord.userId ?? user.id,
          name: user.name ?? "Landlord",
          avatar: user.image ?? "/avatars/landlord-1.jpg",
          email: user.email,
          phone:
            typeof submittedLandlord?.phone === "string"
              ? submittedLandlord.phone
              : existing.landlord.phone,
        },
        status: "pending",
        updatedAt: new Date(),
      })
      .where(eq(property.id, id))
      .returning();

    const res = NextResponse.json(toProperty(row));
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (error) {
    if (error instanceof PropertyInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    throw error;
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const result = await requireLandlord(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const user = result.session.user;
  const { id } = await params;
  const [existing] = await db
    .select()
    .from(property)
    .where(eq(property.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 });
  }

  if (
    existing.landlord.userId !== user.id &&
    existing.landlord.email?.toLowerCase() !== user.email.toLowerCase()
  ) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (existing.status !== "pending") {
    return NextResponse.json(
      { error: "Only pending listings can be deleted." },
      { status: 403 },
    );
  }

  const [deleted] = await db
    .delete(property)
    .where(eq(property.id, id))
    .returning({ id: property.id });

  if (!deleted) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 });
  }

  return NextResponse.json({ deleted: true, id: deleted.id });
}
