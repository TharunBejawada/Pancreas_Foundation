import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/content/JsonLd";
import ProcedureView, { linkedPages } from "@/components/content/ProcedureView";
import { contentSeo, toMetadata } from "@/lib/seo";
import { getContent, publishedConditions, publishedProcedures } from "@/server/content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function load({ params }: Props) {
  const item = await getContent("procedures", (await params).slug);
  if (item?.status !== "published") notFound();
  return item;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const item = await load(props);
  return toMetadata(contentSeo("/treatments", item, item.data.summary || item.data.intro));
}

export default async function Page(props: Props) {
  const item = await load(props);
  const [conditions, procedures] = await Promise.all([publishedConditions(), publishedProcedures()]);
  return (
    <>
      {item.data.faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: item.data.faqs.map((faq) => ({ "@type": "Question", name: faq.title, acceptedAnswer: { "@type": "Answer", text: faq.text } })),
          }}
        />
      )}
      <ProcedureView item={item} {...linkedPages(item, conditions, procedures)} />
    </>
  );
}
