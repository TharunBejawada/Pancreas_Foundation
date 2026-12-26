import { redirect } from "next/navigation";
import AuthShell from "@/components/admin/AuthShell";
import LoginForm from "@/components/admin/LoginForm";
import { getSession } from "@/server/auth/session";

export default async function Page() {
  if (await getSession()) redirect("/admin");
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  );
}
