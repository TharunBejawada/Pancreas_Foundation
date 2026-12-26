import { deleteContent } from "@/server/content";
import { asAdmin, fail } from "@/server/http";
import { isKind, save } from "../handlers";

type Context = { params: Promise<{ kind: string; slug: string }> };

export function PUT(request: Request, { params }: Context) {
  return asAdmin(request, "admin", async (session) => {
    const { kind, slug } = await params;
    return save(request, kind, session.email, slug);
  });
}

export function DELETE(request: Request, { params }: Context) {
  return asAdmin(request, "admin", async () => {
    const { kind, slug } = await params;
    if (!isKind(kind)) return fail("Not found.", 404);
    await deleteContent(kind, slug);
    return Response.json({ ok: true });
  });
}
