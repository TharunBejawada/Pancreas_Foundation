import { asAdmin, fail } from "@/server/http";
import { MAX_IMAGE_BYTES, saveImage, sniffImage } from "@/server/media";

export function POST(request: Request) {
  return asAdmin(request, "admin", async () => {
    if (Number(request.headers.get("content-length")) > MAX_IMAGE_BYTES) return fail("That image is too large.", 413);
    const bytes = new Uint8Array(await request.arrayBuffer());
    if (bytes.length > MAX_IMAGE_BYTES) return fail("That image is too large.", 413);
    const type = sniffImage(bytes);
    if (!type) return fail("Upload a JPG, PNG or WebP image.", 415);
    return Response.json({ src: await saveImage(bytes, type) }, { status: 201 });
  });
}
