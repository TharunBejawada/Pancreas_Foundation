import Link from "next/link";
import { requirePage } from "@/server/auth/session";
import { countSubmissions, listSubmissions } from "@/server/submissions";
import SubmissionTable from "@/components/admin/SubmissionTable";

export default async function Dashboard() {
  await requirePage();
  const [contacts, subscribers, latest] = await Promise.all([
    countSubmissions("contact"),
    countSubmissions("newsletter"),
    listSubmissions("contact", 5),
  ]);

  return (
    <>
      <h1>Dashboard</h1>
      <div className="grid">
        <Link className="card stat" href="/admin/submissions">
          <span>Contact messages</span>
          <b>{contacts}</b>
        </Link>
        <Link className="card stat" href="/admin/submissions?type=newsletter">
          <span>Newsletter sign-ups</span>
          <b>{subscribers}</b>
        </Link>
      </div>
      <section className="card">
        <h2 style={{ fontSize: 18, marginBottom: 12 }}>Latest messages</h2>
        <SubmissionTable type="contact" items={latest.items} />
      </section>
    </>
  );
}
