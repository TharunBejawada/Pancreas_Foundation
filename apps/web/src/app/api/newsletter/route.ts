import { newsletterSchema } from "@pancreas/shared";
import { handlePublicForm } from "@/server/publicForm";

export function POST(request: Request) {
  return handlePublicForm(request, "newsletter", newsletterSchema);
}
