import { NextResponse, connection } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "../../../lib/db";
import { property } from "../../../lib/db/app-schema";
import { toProperty } from "../../../lib/property-payload";


export async function GET() {
  await connection();
  const rows = await db
    .select()
    .from(property)
    .where(eq(property.status, "published"))
    .orderBy(desc(property.featured), desc(property.createdAt));
  const res = NextResponse.json(rows.map(toProperty));
  res.headers.set("Cache-Control", "no-store");
  return res;
}
