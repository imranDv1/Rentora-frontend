import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "../../../../../lib/db";
import { rentalRequest } from "../../../../../lib/db/app-schema";
import { requireAdmin } from "../../../../../lib/session";


export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status });
  }

  const body = await request.json().catch(() => null);
  const status =
    body && typeof body === "object" && typeof (body as { status?: unknown }).status === "string"
      ? (body as { status: string }).status
      : "";

  const allowed = ["pending", "contacted", "approved", "closed"] as const;
  if (!allowed.includes(status as (typeof allowed)[number])) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const { id } = await params;
    const [updated] = await db
    .update(rentalRequest)
    .set({ status: status as (typeof allowed)[number] })
    .where(eq(rentalRequest.id, id))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Request not found." }, { status: 404 });
  }

  return NextResponse.json(updated);
}
