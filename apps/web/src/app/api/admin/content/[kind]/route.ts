import { asAdmin } from "@/server/http";
import { save } from "./handlers";

export function POST(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  return asAdmin(request, "admin", async (session) => save(request, (await params).kind, session.email));
}
