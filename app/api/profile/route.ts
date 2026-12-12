import { NextResponse, type NextRequest, connection } from "next/server";
import { eq, sql } from "drizzle-orm";
import { db } from "../../../lib/db";
import * as schema from "../../../lib/db/schema";
import { property, rentalRequest } from "../../../lib/db/app-schema";
import { getRequestSession } from "../../../lib/session";

function asText(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() : undefined;
}

function ownedBy(email: string, userId: string) {
  return sql`(lower(${property.landlord} ->> 'email') = ${email} or ${property.landlord} ->> 'userId' = ${userId})`;
}

async function countProperty(
  email: string,
  userId: string,
  status: "pending" | "published",
) {
  const [row] = await db
    .select({ count: sql<number>`count(*)` })
    .from(property)
    .where(
      sql`${ownedBy(email, userId)} and ${property.status} = ${status}`,
    );

  return Number(row?.count ?? 0);
}

async function countRequests(email: string, userId: string) {
  const [row] = await db
    .select({ count: sql<number>`count(*)` })
    .from(rentalRequest)
    .innerJoin(property, eq(rentalRequest.propertyId, property.id))
    .where(ownedBy(email, userId));

  return Number(row?.count ?? 0);
}

export async function GET(request: NextRequest) {
  await connection();
  const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [profile] = await db
    .select({
      id: schema.user.id,
      name: schema.user.name,
      email: schema.user.email,
      image: schema.user.image,
      role: schema.user.role,
      bio: schema.user.bio,
      phone: schema.user.phone,
      location: schema.user.location,
      createdAt: schema.user.createdAt,
    })
    .from(schema.user)
    .where(eq(schema.user.id, session.user.id))
    .limit(1);

  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  const email = profile.email.toLowerCase();
  const [published, pending, requests] = await Promise.all([
    countProperty(email, profile.id, "published"),
    countProperty(email, profile.id, "pending"),
    countRequests(email, profile.id),
  ]);

  const res = NextResponse.json({
    profile,
    stats: { published, pending, requests },
  });
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function PATCH(request: NextRequest) {
  const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const updates: Partial<typeof schema.user.$inferInsert> = {};

  if ("name" in record) {
    const name = asText(record.name);
    if (!name) {
      return NextResponse.json({ error: "Your name cannot be empty." }, { status: 400 });
    }
    if (name.length > 80) {
      return NextResponse.json({ error: "Your name is too long." }, { status: 400 });
    }
    updates.name = name;
  }

  if ("bio" in record) {
    const bio = asText(record.bio);
    if (bio && bio.length > 600) {
      return NextResponse.json({ error: "Your bio must be 600 characters or fewer." }, { status: 400 });
    }
    updates.bio = bio || null;
  }

  if ("phone" in record) {
    const phone = asText(record.phone);
    if (phone && phone.length > 40) {
      return NextResponse.json({ error: "That phone number is too long." }, { status: 400 });
    }
    updates.phone = phone || null;
  }

  if ("location" in record) {
    const location = asText(record.location);
    if (location && location.length > 120) {
      return NextResponse.json({ error: "That location is too long." }, { status: 400 });
    }
    updates.location = location || null;
  }

  if ("image" in record) {
    const image = asText(record.image);
    if (image && image.length > 2048) {
      return NextResponse.json({ error: "That image URL is too long." }, { status: 400 });
    }
    updates.image = image || null;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  const [profile] = await db
    .update(schema.user)
    .set(updates)
    .where(eq(schema.user.id, session.user.id))
    .returning({
      id: schema.user.id,
      name: schema.user.name,
      email: schema.user.email,
      image: schema.user.image,
      role: schema.user.role,
      bio: schema.user.bio,
      phone: schema.user.phone,
      location: schema.user.location,
      createdAt: schema.user.createdAt,
    });

  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  // Keep the denormalized landlord snapshot on existing listings in sync so
  // public pages show the current name, photo, and phone number.
  const landlordPatch: Record<string, unknown> = {
    userId: profile.id,
    email: profile.email,
  };
  if (profile.name) landlordPatch.name = profile.name;
  if ("image" in record) landlordPatch.avatar = profile.image ?? "";
  if ("phone" in record) landlordPatch.phone = profile.phone ?? "";

  try {
    await db
      .update(property)
      .set({
        landlord: sql`${property.landlord} || ${JSON.stringify(landlordPatch)}::jsonb`,
      })
      .where(
        sql`lower(${property.landlord} ->> 'email') = ${profile.email.toLowerCase()} or ${property.landlord} ->> 'userId' = ${profile.id}`,
      );
  } catch (error) {
    console.error("Could not sync landlord profile to listings:", error);
  }

  const email = profile.email.toLowerCase();
  const [published, pending, requests] = await Promise.all([
    countProperty(email, profile.id, "published"),
    countProperty(email, profile.id, "pending"),
    countRequests(email, profile.id),
  ]);

  return NextResponse.json({
    profile,
    stats: { published, pending, requests },
  });
}
