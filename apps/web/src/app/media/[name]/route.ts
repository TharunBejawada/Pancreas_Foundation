import { MEDIA_NAME, MEDIA_TYPES, readImage } from "@/server/media";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const match = MEDIA_NAME.exec(name);
  const bytes = match && (await readImage(name).catch(() => undefined));
  if (!match || !bytes) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": MEDIA_TYPES[match[1] as keyof typeof MEDIA_TYPES],
      // A new upload always gets a new name, so this can be cached for good.
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
