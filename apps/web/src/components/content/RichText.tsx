import type { RichNode } from "@pancreas/shared";
import type { ReactNode } from "react";

/** Turns the stored editor document into elements. Text is always escaped by React. */
export default function RichText({ doc }: { doc: RichNode }) {
  let section = 0;

  function render(node: RichNode, key: number): ReactNode {
    const children = node.content?.map(render);
    switch (node.type) {
      case "text":
        return (node.marks ?? []).reduce<ReactNode>(
          (inner, mark) =>
            mark.type === "bold" ? <strong key={key}>{inner}</strong> : mark.type === "italic" ? <em key={key}>{inner}</em> : <a key={key} href={mark.attrs?.href}>{inner}</a>,
          node.text,
        );
      case "paragraph":
        return children?.length ? <p key={key}>{children}</p> : null;
      case "heading":
        return node.attrs?.level === 2 ? <h2 key={key} id={node.content?.length ? `s${section++}` : undefined}>{children}</h2> : <h3 key={key}>{children}</h3>;
      case "bulletList":
        return <ul key={key}>{children}</ul>;
      case "orderedList":
        return <ol key={key}>{children}</ol>;
      case "listItem":
        return <li key={key}>{children}</li>;
      case "blockquote":
        return <blockquote key={key}>{children}</blockquote>;
      case "hardBreak":
        return <br key={key} />;
      case "image":
        return (
          <figure key={key}>
            <img src={node.attrs?.src} alt={node.attrs?.alt ?? ""} loading="lazy" />
            {node.attrs?.title && <figcaption>{node.attrs.title}</figcaption>}
          </figure>
        );
      default:
        return null;
    }
  }

  return <div className="article-body">{doc.content?.map(render)}</div>;
}
