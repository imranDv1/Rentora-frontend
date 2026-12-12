import { NextResponse, type NextRequest, connection } from "next/server";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { property, rentalRequest } from "../../../../lib/db/app-schema";
import { requireAdmin } from "../../../../lib/session";

// Admins get aggregate request counts per listing. Requester details and
// status handling stay private to the landlord who owns the property.
export async function GET(request: NextRequest) {
  await connection();
  const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const rows = await db
    .select({
      propertyId: property.id,
      propertyTitle: property.title,
      propertyStatus: property.status,
      images: property.images,
      total: sql<number>`count(${rentalRequest.id})`,
      pending: sql<number>`count(${rentalRequest.id}) filter (where ${rentalRequest.status} = 'pending')`,
      contacted: sql<number>`count(${rentalRequest.id}) filter (where ${rentalRequest.status} = 'contacted')`,
      approved: sql<number>`count(${rentalRequest.id}) filter (where ${rentalRequest.status} = 'approved')`,
      closed: sql<number>`count(${rentalRequest.id}) filter (where ${rentalRequest.status} = 'closed')`,
    })
    .from(property)
    .leftJoin(rentalRequest, eq(rentalRequest.propertyId, property.id))
    .groupBy(property.id, property.title, property.status, property.images)
    .orderBy(desc(sql`count(${rentalRequest.id})`), desc(property.createdAt));

  const res = NextResponse.json(
    rows.map((row) => {
      const { images, ...rest } = row;
      return {
        ...rest,
        coverImage: images?.[0] ?? null,
        total: Number(row.total),
        pending: Number(row.pending),
        contacted: Number(row.contacted),
        approved: Number(row.approved),
        closed: Number(row.closed),
      };
    }),
  );
  res.headers.set("Cache-Control", "no-store");
  return res;
}
