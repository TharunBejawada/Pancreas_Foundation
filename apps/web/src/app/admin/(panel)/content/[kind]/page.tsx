import { CONDITION_GROUPS, PROCEDURE_GROUPS } from "@pancreas/shared";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContentList, { type Row } from "@/components/admin/ContentList";
import Icon from "@/components/admin/Icon";
import { PageHeader } from "@/components/admin/ui";
import { CONTENT_UI, isKind } from "@/lib/contentFields";
import { requirePage } from "@/server/auth/session";
import { listContent } from "@/server/content";

export default async function Page({ params }: { params: Promise<{ kind: string }> }) {
  await requirePage();
  const { kind } = await params;
  if (!isKind(kind)) notFound();
  const ui = CONTENT_UI[kind];

  const rows: Row[] =
    kind === "blogs"
      ? (await listContent("blogs")).map(({ slug, title, status, data }) => ({ slug, title, status, image: data.cover.src, detail: [data.category, data.authorName].filter(Boolean).join(" · ") }))
      : kind === "conditions"
        ? (await listContent("conditions")).map(({ slug, title, status, data }) => ({ slug, title, status, image: data.cardImage.src, detail: CONDITION_GROUPS.find((group) => group.value === data.group)!.label }))
        : (await listContent("procedures")).map(({ slug, title, status, data }) => ({ slug, title, status, image: data.cardImage.src || data.cover.src, detail: PROCEDURE_GROUPS.find((group) => group.value === data.group)!.label }));

  return (
    <>
      <PageHeader title={ui.title} description={ui.description}>
        <Link className="button solid" href={`/admin/content/${kind}/new`}><Icon name="plus" />New {ui.one}</Link>
      </PageHeader>
      <ContentList kind={kind} rows={rows.sort((a, b) => a.title.localeCompare(b.title))} />
    </>
  );
}
