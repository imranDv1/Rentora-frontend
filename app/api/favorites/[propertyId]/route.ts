import { NextResponse, type NextRequest } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "../../../../lib/db";
import { favorite } from "../../../../lib/db/app-schema";
import { getRequestSession } from "../../../../lib/session";


export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ propertyId: string }> }
) {
    const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { propertyId } = await params;
    await db
    .delete(favorite)
    .where(and(eq(favorite.userId, session.user.id), eq(favorite.propertyId, propertyId)));
  return NextResponse.json({ saved: false });
}
