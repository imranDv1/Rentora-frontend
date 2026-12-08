import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../../../lib/db";
import { property } from "../../../../../lib/db/app-schema";
import { requireAdmin } from "../../../../../lib/session";
import { buildPropertyRecord, PropertyInputError, toProperty } from "../../../../../lib/property-payload";


export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const { id } = await params;
    const [existing] = await db.select().from(property).where(eq(property.id, id)).limit(1);
  if (!existing) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  try {
    const record = buildPropertyRecord(body, existing);
    const [row] = await db.update(property).set(record).where(eq(property.id, id)).returning();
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
  { params }: { params: Promise<{ id: string }> }
) {
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const { id } = await params;
    const [deleted] = await db.delete(property).where(eq(property.id, id)).returning({ id: property.id });
  if (!deleted) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }
  return NextResponse.json({ deleted: true, id: deleted.id });
}
