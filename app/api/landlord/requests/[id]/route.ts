import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../../../lib/db";
import { property, rentalRequest } from "../../../../../lib/db/app-schema";
import { requireLandlord } from "../../../../../lib/session";
import { notifyRequesterStatusChanged } from "../../../../../lib/notify";

const allowed = ["pending", "contacted", "approved", "closed"] as const;
type RequestStatus = (typeof allowed)[number];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const result = await requireLandlord(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const body = await request.json().catch(() => null);
  const status =
    body && typeof body === "object" && typeof (body as { status?: unknown }).status === "string"
      ? (body as { status: string }).status
      : "";

  if (!allowed.includes(status as RequestStatus)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const { id } = await params;
  const [row] = await db
    .select({
      id: rentalRequest.id,
      status: rentalRequest.status,
      userId: rentalRequest.userId,
      email: rentalRequest.email,
      propertyId: rentalRequest.propertyId,
      propertyTitle: rentalRequest.propertyTitle,
      landlord: property.landlord,
    })
    .from(rentalRequest)
    .innerJoin(property, eq(rentalRequest.propertyId, property.id))
    .where(eq(rentalRequest.id, id))
    .limit(1);

  if (!row) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  const user = result.session.user;
  const ownsProperty =
    row.landlord.userId === user.id ||
    row.landlord.email?.toLowerCase() === user.email.toLowerCase();

  if (!ownsProperty) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [updated] = await db
    .update(rentalRequest)
    .set({ status: status as RequestStatus })
    .where(eq(rentalRequest.id, id))
    .returning();

  // Notify the renter when the landlord actually changes the status. This
  // covers logged-in renters (in-app + email) and guests who left an email.
  if (updated && updated.status !== row.status) {
    await notifyRequesterStatusChanged({
      request: {
        userId: updated.userId,
        email: updated.email,
        propertyId: updated.propertyId,
        propertyTitle: updated.propertyTitle,
      },
      status: updated.status,
      landlordName: row.landlord.name,
    });
  }

  return NextResponse.json(updated);
}
