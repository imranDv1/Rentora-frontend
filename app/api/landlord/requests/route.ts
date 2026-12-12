import { NextResponse, type NextRequest, connection } from "next/server";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { property, rentalRequest } from "../../../../lib/db/app-schema";
import { user } from "../../../../lib/db/auth-schema";
import { requireLandlord } from "../../../../lib/session";

// Rental requests are private to the landlord who owns the property. Admins
// only see aggregate counts elsewhere in the admin dashboard.
export async function GET(request: NextRequest) {
  await connection();
  const result = await requireLandlord(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const email = result.session.user.email.toLowerCase();
  const userId = result.session.user.id;

  const rows = await db
    .select({
      id: rentalRequest.id,
      propertyId: rentalRequest.propertyId,
      propertyTitle: rentalRequest.propertyTitle,
      userId: rentalRequest.userId,
      requesterImage: user.image,
      name: rentalRequest.name,
      email: rentalRequest.email,
      phone: rentalRequest.phone,
      moveInDate: rentalRequest.moveInDate,
      leaseLength: rentalRequest.leaseLength,
      monthlyRent: rentalRequest.monthlyRent,
      status: rentalRequest.status,
      note: rentalRequest.note,
      createdAt: rentalRequest.createdAt,
      updatedAt: rentalRequest.updatedAt,
    })
    .from(rentalRequest)
    .innerJoin(property, eq(rentalRequest.propertyId, property.id))
    .leftJoin(user, eq(rentalRequest.userId, user.id))
    .where(
      sql`lower(${property.landlord} ->> 'email') = ${email} or ${property.landlord} ->> 'userId' = ${userId}`,
    )
    .orderBy(desc(rentalRequest.createdAt));

  const res = NextResponse.json(rows);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
