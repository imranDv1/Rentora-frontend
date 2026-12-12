import { NextResponse, connection } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { property } from "../../../../lib/db/app-schema";
import { toProperty } from "../../../../lib/property-payload";


export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  await connection();
  const { id } = await params;
  const [row] = await db
    .select()
    .from(property)
    .where(and(eq(property.id, id), eq(property.status, "published")))
    .limit(1);

  if (!row) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  const res = NextResponse.json(toProperty(row));
  res.headers.set("Cache-Control", "no-store");
  return res;
}
