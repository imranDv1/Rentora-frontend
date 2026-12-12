import { NextResponse, type NextRequest } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "../../../lib/db";
import { rentalRequest, property } from "../../../lib/db/app-schema";
import { notifyLandlordNewRequest } from "../../../lib/notify";
import { getRequestSession } from "../../../lib/session";


function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
    const body = await request.json().catch(() => null);
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null;

  const propertyId = asString(record?.propertyId);
  const moveInDate = asString(record?.moveInDate);
  const leaseLength = asString(record?.leaseLength);
  const name = asString(record?.name);
  const email = asString(record?.email).toLowerCase();
  const phone = asString(record?.phone);
  const note = asString(record?.note);

  if (!propertyId || !moveInDate || !leaseLength || !name || !email) {
    return NextResponse.json(
      { error: "Property, name, email, move-in date, and lease length are required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
  }

    const [listing] = await db
    .select({
      id: property.id,
      title: property.title,
      price: property.price,
      landlord: property.landlord,
    })
    .from(property)
    .where(and(eq(property.id, propertyId), eq(property.status, "published")))
    .limit(1);

  if (!listing) {
    return NextResponse.json({ error: "Property not found." }, { status: 404 });
  }

  const session = await getRequestSession(request.headers);

  const [created] = await db
    .insert(rentalRequest)
    .values({
      id: crypto.randomUUID(),
      propertyId: listing.id,
      propertyTitle: listing.title,
      userId: session?.user?.id ?? null,
      name,
      email,
      phone: phone || null,
      moveInDate,
      leaseLength,
      monthlyRent: listing.price,
      status: "pending",
      note: note || null,
    })
    .returning();

  await notifyLandlordNewRequest({
    property: { id: listing.id, title: listing.title, landlord: listing.landlord },
    requesterName: name,
    requesterEmail: email,
    moveInDate,
  });

  return NextResponse.json(
    {
      id: created.id,
      status: created.status,
      propertyId: created.propertyId,
      propertyTitle: created.propertyTitle,
      moveInDate: created.moveInDate,
      leaseLength: created.leaseLength,
      monthlyRent: created.monthlyRent,
      createdAt: created.createdAt,
    },
    { status: 201 },
  );
}
