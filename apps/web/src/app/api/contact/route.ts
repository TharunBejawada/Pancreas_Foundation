import { contactSchema } from "@pancreas/shared";
import { handlePublicForm } from "@/server/publicForm";

export function POST(request: Request) {
  return handlePublicForm(request, "contact", contactSchema);
}
