import { NextResponse, type NextRequest, connection } from "next/server";
import { auth } from "../../../lib/auth";


export async function GET(request: NextRequest) {
  await connection();
  const session = await auth.api.getSession({ headers: request.headers });
  const res = NextResponse.json(session);
  res.headers.set("Cache-Control", "no-store");
  return res;
}
