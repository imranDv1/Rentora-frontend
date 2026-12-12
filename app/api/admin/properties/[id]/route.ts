import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../../../lib/db";
import { property } from "../../../../../lib/db/app-schema";
import { requireAdmin } from "../../../../../lib/session";
import { buildPropertyRecord, PropertyInputError, toProperty } from "../../../../../lib/property-payload";
import { notifyPropertyApproved, notifyPropertyRemoved } from "../../../../../lib/notify";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const { id } = await params;
  const [existing] = await db
    .select()
    .from(property)
    .where(eq(property.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  try {
    const record = buildPropertyRecord(body, existing);
    const [row] = await db
      .update(property)
      .set(record)
      .where(eq(property.id, id))
      .returning();

    // Landlord submitted a home and an admin just accepted it.
    if (existing.status === "pending" && row.status === "published") {
      await notifyPropertyApproved(row);
    }

    return NextResponse.json(toProperty(row));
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
  const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const { id } = await params;
  const [existing] = await db
    .select()
    .from(property)
    .where(eq(property.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  const [deleted] = await db
    .delete(property)
    .where(eq(property.id, id))
    .returning({ id: property.id });

  if (!deleted) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  // Tell the landlord their home was removed (in-app + email).
  await notifyPropertyRemoved(existing);

  return NextResponse.json({ deleted: true, id: deleted.id });
}
