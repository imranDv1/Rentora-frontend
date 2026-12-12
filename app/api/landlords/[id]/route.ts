import { NextResponse, type NextRequest, connection } from "next/server";
import { desc, sql } from "drizzle-orm";
import { db } from "../../../../lib/db";
import * as schema from "../../../../lib/db/schema";
import { property } from "../../../../lib/db/app-schema";
import { toProperty } from "../../../../lib/property-payload";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  await connection();
  const { id } = await params;
  const identifier = decodeURIComponent(id).trim();
  if (!identifier) {
    return NextResponse.json({ error: "Landlord not found." }, { status: 404 });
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
    .where(
      sql`${schema.user.id} = ${identifier} or lower(${schema.user.email}) = ${identifier.toLowerCase()}`,
    )
    .limit(1);

  if (!profile) {
    return NextResponse.json({ error: "Landlord not found." }, { status: 404 });
  }

  const rows = await db
    .select()
    .from(property)
    .where(
      sql`(lower(${property.landlord} ->> 'email') = ${profile.email.toLowerCase()} or ${property.landlord} ->> 'userId' = ${profile.id}) and ${property.status} = 'published'`,
    )
    .orderBy(desc(property.featured), desc(property.createdAt));

  const isLandlord = profile.role === "landlord" || profile.role === "admin";
  if (!isLandlord && rows.length === 0) {
    return NextResponse.json({ error: "Landlord not found." }, { status: 404 });
  }

  const res = NextResponse.json({
    landlord: {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      image: profile.image,
      bio: profile.bio,
      phone: profile.phone,
      location: profile.location,
      role: profile.role,
      createdAt: profile.createdAt,
      verified: isLandlord,
    },
    stats: { published: rows.length },
    properties: rows.map(toProperty),
  });
  res.headers.set("Cache-Control", "no-store");
  return res;
}
