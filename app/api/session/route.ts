import { NextResponse, type NextRequest } from "next/server";
import { auth } from "../../../lib/auth";

export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers });
  const res = NextResponse.json(session);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
