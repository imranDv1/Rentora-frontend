import { NextResponse, type NextRequest } from "next/server";
import { UTApi } from "uploadthing/server";
import { getRequestSession } from "../../../../lib/session";

export async function POST(request: NextRequest) {
  const session = await getRequestSession(request.headers);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.UPLOADTHING_TOKEN) {
    return NextResponse.json(
      { error: "UPLOADTHING_TOKEN is not configured on the server." },
      { status: 500 },
    );
  }

  let file: File;
  try {
    const form = await request.formData();
    const upload = form.get("file");
    if (!(upload instanceof File)) {
      return NextResponse.json(
        { error: "Attach an image under the 'file' field." },
        { status: 400 },
      );
    }
    file = upload;
  } catch {
    return NextResponse.json({ error: "Could not read the uploaded file." }, { status: 400 });
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Only image uploads are supported." }, { status: 400 });
  }

  const utapi = new UTApi({ token: process.env.UPLOADTHING_TOKEN });
  const uploaded = await utapi.uploadFiles(file, { acl: "public-read" });
  if (uploaded.error) {
    return NextResponse.json({ error: uploaded.error.message }, { status: 400 });
  }

  return NextResponse.json({
    url: uploaded.data.ufsUrl || uploaded.data.url,
    key: uploaded.data.key,
  });
}
