"use client";

import type { ContentKind } from "@pancreas/shared";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CONTENT_UI } from "@/lib/contentFields";
import { api } from "./api";
import Icon from "./Icon";
import Modal from "./Modal";
import { EmptyState } from "./ui";

export type Row = { slug: string; title: string; status: "draft" | "published"; image: string; detail: string };

export default function ContentList({ kind, rows }: { kind: ContentKind; rows: Row[] }) {
  const router = useRouter();
  const ui = CONTENT_UI[kind];
  const [query, setQuery] = useState("");
  const [doomed, setDoomed] = useState<Row>();
  const [error, setError] = useState("");
  const needle = query.trim().toLowerCase();
  const shown = rows.filter((row) => `${row.title} ${row.detail}`.toLowerCase().includes(needle));

  async function remove(row: Row) {
    setDoomed(undefined);
    setError("");
    try {
      await api(`/api/admin/content/${kind}/${row.slug}`, "DELETE");
      router.refresh();
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  return (
    <section className="card">
      <div className="search" style={{ marginBottom: 8 }}>
        <Icon name="search" />
        <input className="input" type="search" aria-label={`Search ${ui.title.toLowerCase()}`} placeholder={`Search ${ui.title.toLowerCase()}`} value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {!shown.length ? (
        <EmptyState icon={kind === "blogs" ? "article" : "heart"}>{needle ? "Nothing matches your search." : `No ${ui.title.toLowerCase()} yet.`}</EmptyState>
      ) : (
        <ul className="list">
          {shown.map((row) => (
            <li key={row.slug}>
              <div className="row content-row">
                <span className="thumb">{row.image ? <img src={row.image} alt="" /> : <Icon name="image" />}</span>
                <span className="row-main">
                  <b><Link href={`/admin/content/${kind}/${row.slug}`}>{row.title}</Link></b>
                  <span>{row.detail}</span>
                </span>
                <span className={`badge dot ${row.status === "published" ? "good" : "warn"}`}>{row.status === "published" ? "Published" : "Draft"}</span>
                <span className="row-actions">
                  <Link className="button soft small" href={`/admin/content/${kind}/${row.slug}`}>Edit</Link>
                  <a className="button soft small" href={row.status === "published" ? `${ui.path}/${row.slug}` : `/admin/preview/${kind}/${row.slug}`} target="_blank" rel="noreferrer">{row.status === "published" ? "View" : "Preview"}</a>
                  <button type="button" className="button soft small" onClick={() => setDoomed(row)}>Delete</button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
      {doomed && (
        <Modal label={`Delete this ${ui.one}?`} onClose={() => setDoomed(undefined)}>
          <h2>Delete this {ui.one}?</h2>
          <p style={{ fontSize: 14 }}><b>{doomed.title}</b><br />This cannot be undone.</p>
          <div className="row-actions" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="button soft" onClick={() => setDoomed(undefined)}>Cancel</button>
            <button type="button" className="button danger" onClick={() => remove(doomed)}>Delete</button>
          </div>
        </Modal>
      )}
    </section>
  );
}
