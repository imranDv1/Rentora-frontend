import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "../../../../lib/session";


export async function GET(request: NextRequest) {
    const result = await requireAdmin(request.headers);
  if (!result.ok) {
    return NextResponse.json({
      authenticated: result.status === 403,
      isAdmin: false,
    });
  }
  return NextResponse.json({ authenticated: true, isAdmin: true });
}
