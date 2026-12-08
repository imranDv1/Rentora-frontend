import { NextResponse, type NextRequest, connection } from "next/server";
import { desc } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { rentalRequest } from "../../../../lib/db/app-schema";
import { requireAdmin } from "../../../../lib/session";



export async function GET(request: NextRequest) {
  await connection();
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }
    const rows = await db.select().from(rentalRequest).orderBy(desc(rentalRequest.createdAt));
  const res = NextResponse.json(rows);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
