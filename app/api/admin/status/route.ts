import { NextResponse, type NextRequest, connection } from "next/server";
import { requireAdmin } from "../../../../lib/session";



export async function GET(request: NextRequest) {
  await connection();
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({
      authenticated: result.status === 403,
      isAdmin: false,
    });
  }
  return NextResponse.json({ authenticated: true, isAdmin: true });
}
