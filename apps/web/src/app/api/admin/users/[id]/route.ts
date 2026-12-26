import { adminActionSchema } from "@pancreas/shared";
import { deleteAdmin, ProtectedUser, updateAdmin } from "@/server/admins";
import { asAdmin, fail, readJson } from "@/server/http";

type Context = { params: Promise<{ id: string }> };

const protect = async (run: () => Promise<Response>) => {
  try {
    return await run();
  } catch (error) {
    if (error instanceof ProtectedUser) return fail("This account cannot be changed here.", 403);
    throw error;
  }
};

export function PATCH(request: Request, { params }: Context) {
  return asAdmin(request, "superadmin", async () => {
    const body = await readJson(request, adminActionSchema);
    if ("error" in body) return body.error;
    const { id } = await params;
    return protect(async () => Response.json(await updateAdmin(id, body.data.action)));
  });
}

export function DELETE(request: Request, { params }: Context) {
  return asAdmin(request, "superadmin", async () => {
    const { id } = await params;
    return protect(async () => {
      await deleteAdmin(id);
      return Response.json({ ok: true });
    });
  });
}
