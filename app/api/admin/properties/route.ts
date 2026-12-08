import { NextResponse, type NextRequest, connection } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { property } from "../../../../lib/db/app-schema";
import { requireAdmin } from "../../../../lib/session";
import { buildPropertyRecord, PropertyInputError, toProperty } from "../../../../lib/property-payload";



export async function GET(request: NextRequest) {
  await connection();
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
    const rows = await db.select().from(property).orderBy(desc(property.createdAt));
  const res = NextResponse.json(rows.map(toProperty));
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function POST(request: NextRequest) {
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
  const body = await request.json().catch(() => null);
  try {
    const record = buildPropertyRecord(body);
        const [row] = await db.insert(property).values(record).returning();
    return NextResponse.json(toProperty(row), { status: 201 });
  } catch (error) {
    if (error instanceof PropertyInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    throw error;
  }
}
