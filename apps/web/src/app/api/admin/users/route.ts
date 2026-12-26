import { createAdminSchema } from "@pancreas/shared";
import { createAdmin } from "@/server/admins";
import { asAdmin, fail, readJson } from "@/server/http";

export function POST(request: Request) {
  return asAdmin(request, "superadmin", async () => {
    const body = await readJson(request, createAdminSchema);
    if ("error" in body) return body.error;
    try {
      return Response.json({ temporaryPassword: await createAdmin(body.data.email) }, { status: 201 });
    } catch (error) {
      if (error instanceof Error && error.name === "UsernameExistsException") return fail("That email already has an account.", 409);
      throw error;
    }
  });
}
