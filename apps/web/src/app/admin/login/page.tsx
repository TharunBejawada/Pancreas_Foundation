import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { getSession } from "@/server/auth/session";

export default async function Page() {
  if (await getSession()) redirect("/admin");
  return (
    <main className="admin-login">
      <LoginForm />
    </main>
  );
}
