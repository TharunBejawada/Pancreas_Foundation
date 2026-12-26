import Link from "next/link";
import SubmissionTable from "@/components/admin/SubmissionTable";
import { requirePage } from "@/server/auth/session";
import { listSubmissions } from "@/server/submissions";

type Props = { searchParams: Promise<{ type?: string; before?: string }> };

export default async function Page({ searchParams }: Props) {
  await requirePage();
  const query = await searchParams;
  const type = query.type === "newsletter" ? "newsletter" : "contact";
  const before = typeof query.before === "string" && !Number.isNaN(Date.parse(query.before)) ? query.before : undefined;
  const { items, next } = await listSubmissions(type, 25, before);

  return (
    <>
      <h1>Submissions</h1>
      <nav className="tabs" aria-label="Submission type">
        <Link href="/admin/submissions" aria-current={type === "contact" ? "page" : undefined}>Contact messages</Link>
        <Link href="/admin/submissions?type=newsletter" aria-current={type === "newsletter" ? "page" : undefined}>Newsletter</Link>
      </nav>
      <section className="card">
        <SubmissionTable type={type} items={items} />
      </section>
      <div className="row-actions">
        {before && <Link className="btn ghost" href={`/admin/submissions?type=${type}`}>Newest</Link>}
        {next && <Link className="btn ghost" href={`/admin/submissions?type=${type}&before=${encodeURIComponent(next)}`}>Older</Link>}
      </div>
    </>
  );
}
