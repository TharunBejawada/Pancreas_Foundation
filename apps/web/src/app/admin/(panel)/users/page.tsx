import UserManager from "@/components/admin/UserManager";
import { listAdmins } from "@/server/admins";
import { requirePage } from "@/server/auth/session";

export default async function Page() {
  await requirePage("superadmin");
  return <UserManager users={await listAdmins()} />;
}
