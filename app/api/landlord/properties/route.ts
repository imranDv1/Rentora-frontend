import { NextResponse, type NextRequest, connection } from "next/server";
import { desc, sql } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { property } from "../../../../lib/db/app-schema";
import { requireLandlord } from "../../../../lib/session";
import {
  buildPropertyRecord,
  PropertyInputError,
  toProperty,
} from "../../../../lib/property-payload";
import { notifyAdminsNewSubmission } from "../../../../lib/notify";

export async function GET(request: NextRequest) {
  await connection();
  const result = await requireLandlord(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const email = result.session.user.email.toLowerCase();
  const userId = result.session.user.id;

  const rows = await db
    .select()
    .from(property)
    .where(
      sql`lower(${property.landlord} ->> 'email') = ${email} or ${property.landlord} ->> 'userId' = ${userId}`,
    )
    .orderBy(desc(property.createdAt));

  const res = NextResponse.json(rows.map(toProperty));
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export async function POST(request: NextRequest) {
  await connection();
  const result = await requireLandlord(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const user = result.session.user;
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });
  }

  try {
    const record = buildPropertyRecord(body);
    const submittedLandlord = (body as { landlord?: { phone?: unknown } }).landlord;

    const [row] = await db
      .insert(property)
      .values({
        ...record,
        id: crypto.randomUUID(),
        featured: false,
        rating: 5,
        reviews: 0,
        landlord: {
          userId: user.id,
          name: user.name ?? "Landlord",
          avatar: user.image ?? "/avatars/landlord-1.jpg",
          since: String(new Date().getFullYear()),
          responseTime: "Within a day",
          verified: false,
          email: user.email,
          phone:
            typeof submittedLandlord?.phone === "string"
              ? submittedLandlord.phone
              : "",
        },
        status: "pending",
      })
      .returning();

    await notifyAdminsNewSubmission(row);

    const res = NextResponse.json(toProperty(row), { status: 201 });
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (error) {
    if (error instanceof PropertyInputError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    console.error("Could not create landlord property:", error);
    return NextResponse.json({ error: "Could not create property." }, { status: 500 });
  }
}
