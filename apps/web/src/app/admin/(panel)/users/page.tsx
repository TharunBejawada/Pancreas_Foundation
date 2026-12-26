import UserManager from "@/components/admin/UserManager";
import { listAdmins } from "@/server/admins";
import { requirePage } from "@/server/auth/session";

export default async function Page() {
  await requirePage("superadmin");
  return (
    <>
      <h1>Admin users</h1>
      <UserManager users={await listAdmins()} />
    </>
  );
}
