import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "../../../lib/db";
import { property } from "../../../lib/db/app-schema";
import { toProperty } from "../../../lib/property-payload";

export async function GET() {
  const rows = await db
    .select()
    .from(property)
    .orderBy(desc(property.featured), desc(property.createdAt));
  const res = NextResponse.json(rows.map(toProperty));
  res.headers.set("Cache-Control", "no-store");
  return res;
}
