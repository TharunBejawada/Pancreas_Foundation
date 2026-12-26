import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleView from "@/components/content/ArticleView";
import ConditionView from "@/components/content/ConditionView";
import ProcedureView, { linkedPages } from "@/components/content/ProcedureView";
import { requirePage } from "@/server/auth/session";
import { getContent, publishedConditions, publishedPosts, publishedProcedures } from "@/server/content";

/** Shows a draft exactly as the public page would, to signed-in admins only. */
export default async function Preview({ params }: { params: Promise<{ kind: string; slug: string }> }) {
  await requirePage();
  const { kind, slug } = await params;

  let view;
  if (kind === "blogs") {
    const post = await getContent(kind, slug);
    if (!post) notFound();
    view = <ArticleView post={post} others={(await publishedPosts()).filter((other) => other.slug !== slug)} />;
  } else if (kind === "conditions") {
    const item = await getContent(kind, slug);
    if (!item) notFound();
    const published = await publishedConditions();
    view = <ConditionView item={item} related={item.data.related.flatMap((related) => published.find((other) => other.slug === related) ?? [])} />;
  } else if (kind === "procedures") {
    const item = await getContent(kind, slug);
    if (!item) notFound();
    view = <ProcedureView item={item} {...linkedPages(item, await publishedConditions(), await publishedProcedures())} />;
  } else {
    notFound();
  }

  return (
    <div className="public-preview" style={{ background: "#fff" }}>
      <div className="preview-bar">Preview · this is how the page will look. <Link href={`/admin/content/${kind}/${slug}`}>Back to editing</Link></div>
      <main>{view}</main>
    </div>
  );
}
