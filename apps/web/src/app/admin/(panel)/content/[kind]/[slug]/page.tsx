import { contentSchemas } from "@pancreas/shared";
import { notFound } from "next/navigation";
import ContentEditor from "@/components/admin/ContentEditor";
import { requirePage } from "@/server/auth/session";
import { getContent, listContent } from "@/server/content";

export default async function Page({ params }: { params: Promise<{ kind: string; slug: string }> }) {
  await requirePage();
  const { kind, slug } = await params;
  if (kind !== "blogs" && kind !== "conditions") notFound();

  const creating = slug === "new";
  const found = creating ? undefined : await getContent(kind, slug);
  if (!creating && !found) notFound();

  const item = found
    ? { title: found.title, slug: found.slug, status: found.status, seo: found.seo, updatedAt: found.updatedAt, data: found.data }
    : { title: "", slug: "", status: "draft" as const, seo: { title: "", description: "", keywords: "" }, data: contentSchemas[kind].shape.data.parse({}) };
  const others = kind === "conditions" ? (await listContent(kind)).filter((other) => other.slug !== slug).map(({ slug, title }) => ({ slug, title })) : [];

  // The key resets the form when moving between pages.
  return <ContentEditor key={slug} kind={kind} item={item} savedSlug={found?.slug} others={others} />;
}
