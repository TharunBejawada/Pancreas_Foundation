"use client";

import { slugify, type ContentInput, type ContentKind, type RichNode } from "@pancreas/shared";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { CONTENT_UI, type Field } from "@/lib/contentFields";
import { api } from "./api";
import Icon from "./Icon";
import ImageField from "./ImageField";
import RichTextEditor from "./RichTextEditor";
import { PageHeader } from "./ui";

type Data = Record<string, unknown>;
type Item = { title: string; text: string };
export type Others = Record<"conditions" | "procedures", { slug: string; title: string }[]>;
type Props = { kind: ContentKind; item: ContentInput & { data: object }; savedSlug?: string; others: Others };

const read = (data: Data, path: string) => path.split(".").reduce<unknown>((value, key) => (value as Data | undefined)?.[key], data);

function write(data: Data, path: string, value: unknown): Data {
  const [key, ...rest] = path.split(".");
  return { ...data, [key]: rest.length ? write((data[key] ?? {}) as Data, rest.join("."), value) : value };
}

function Items({ label, value, onChange }: { label: string; value: Item[]; onChange: (value: Item[]) => void }) {
  const set = (index: number, change: Partial<Item>) => onChange(value.map((item, i) => (i === index ? { ...item, ...change } : item)));
  const move = (index: number, by: number) => {
    const next = [...value];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    onChange(next);
  };

  return (
    <fieldset className="items">
      <legend>{label}</legend>
      {value.map((item, index) => (
        <div className="item" key={index}>
          <input className="input" aria-label={`${label} ${index + 1}: heading`} placeholder="Heading" maxLength={200} value={item.title} onChange={(event) => set(index, { title: event.target.value })} />
          <textarea className="input" aria-label={`${label} ${index + 1}: text`} placeholder="Text" rows={2} maxLength={1500} value={item.text} onChange={(event) => set(index, { text: event.target.value })} />
          <div className="item-actions">
            <button type="button" className="icon-button" aria-label="Move up" disabled={index === 0} onClick={() => move(index, -1)}><Icon name="up" /></button>
            <button type="button" className="icon-button" aria-label="Move down" disabled={index === value.length - 1} onClick={() => move(index, 1)}><Icon name="down" /></button>
            <button type="button" className="icon-button" aria-label="Remove" onClick={() => onChange(value.filter((_, i) => i !== index))}><Icon name="close" /></button>
          </div>
        </div>
      ))}
      <button type="button" className="button soft small" onClick={() => onChange([...value, { title: "", text: "" }])}><Icon name="plus" />Add</button>
    </fieldset>
  );
}

function Control({ field, value, others, onChange }: { field: Field; value: unknown; others: Props["others"]; onChange: (value: unknown) => void }) {
  const help = field.help && <small>{field.help}</small>;
  switch (field.type) {
    case "image":
      return <ImageField label={field.label} value={value as { src: string; alt: string }} onChange={onChange} />;
    case "items":
      return <Items label={field.label} value={value as Item[]} onChange={onChange} />;
    case "richtext":
      return (
        <>
          <RichTextEditor label={field.label} value={value as RichNode} onChange={onChange} />
          {help}
        </>
      );
    case "checkbox":
      return (
        <label className="check">
          <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} />
          {field.label}
        </label>
      );
    case "tags":
    case "related": {
      const chosen = value as string[];
      const options = field.type === "related" ? others[field.source].map((other) => ({ value: other.slug, label: other.title })) : field.options;
      return (
        <fieldset className="chips">
          <legend>{field.label}</legend>
          {options.map((option) => (
            <label key={option.value} className="chip">
              <input type="checkbox" checked={chosen.includes(option.value)} onChange={(event) => onChange(event.target.checked ? [...chosen, option.value] : chosen.filter((v) => v !== option.value))} />
              {option.label}
            </label>
          ))}
          {!options.length && <small>No other pages yet.</small>}
        </fieldset>
      );
    }
    default:
      return (
        <label className="field">
          {field.label}
          {field.type === "select" ? (
            <select className="input" value={String(value)} onChange={(event) => onChange(event.target.value)}>
              {field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          ) : field.type === "textarea" || field.type === "lines" ? (
            <textarea className="input" rows={4} value={field.type === "lines" ? (value as string[]).join("\n") : String(value)} onChange={(event) => onChange(field.type === "lines" ? event.target.value.split("\n") : event.target.value)} />
          ) : (
            <input className="input" type={field.type} value={String(value)} onChange={(event) => onChange(event.target.value)} />
          )}
          {help}
        </label>
      );
  }
}

export default function ContentEditor({ kind, item, savedSlug, others }: Props) {
  const router = useRouter();
  const ui = CONTENT_UI[kind];
  const [form, setForm] = useState(item);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function change(next: (current: typeof form) => typeof form) {
    setForm(next);
    setDirty(true);
    setNotice("");
    setError("");
  }
  const seo = (key: keyof ContentInput["seo"], value: string) => change((current) => ({ ...current, seo: { ...current.seo, [key]: value } }));

  async function save(status: ContentInput["status"]) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const slug = form.slug || slugify(form.title);
      const url = `/api/admin/content/${kind}${savedSlug ? `/${savedSlug}` : ""}`;
      const saved = await api<{ slug: string; updatedAt: string }>(url, savedSlug ? "PUT" : "POST", { ...form, slug, status });
      setForm((current) => ({ ...current, slug: saved.slug, status, updatedAt: saved.updatedAt }));
      setDirty(false);
      setNotice(status === "published" ? "Published" : "Saved as draft");
      if (saved.slug !== savedSlug) router.replace(`/admin/content/${kind}/${saved.slug}`);
      router.refresh();
    } catch (failure) {
      setError((failure as Error).message);
    }
    setBusy(false);
  }

  const published = form.status === "published";

  return (
    <form className="editor-form" onSubmit={(event: FormEvent) => event.preventDefault()}>
      <PageHeader title={savedSlug ? `Edit ${ui.one}` : `New ${ui.one}`} description={published ? "This page is live on the website." : "Draft: only admins can see it."}>
        <Link className="button soft" href={`/admin/content/${kind}`}><Icon name="back" />All {ui.title.toLowerCase()}</Link>
      </PageHeader>

      <section className="card stack">
        <label className="field">Title
          <input className="input" maxLength={150} value={form.title} onChange={(event) => change((current) => ({ ...current, title: event.target.value, slug: !savedSlug && current.slug === slugify(current.title) ? slugify(event.target.value) : current.slug }))} />
        </label>
      </section>

      {ui.groups.map((group, index) => (
        <details key={group.title} className="card group" open={index < 2}>
          <summary><h2>{group.title}</h2></summary>
          {group.description && <p className="group-help">{group.description}</p>}
          <div className="stack">
            {group.fields.map((field) => (
              <Control key={field.name} field={field} others={others} value={read(form.data as Data, field.name)} onChange={(value) => change((current) => ({ ...current, data: write(current.data as Data, field.name, value) }))} />
            ))}
          </div>
        </details>
      ))}

      <section className="card stack">
        <h2>Search engines (SEO)</h2>
        <label className="field">Title
          <input className="input" maxLength={150} placeholder={form.title} value={form.seo.title} onChange={(event) => seo("title", event.target.value)} />
          <small>{(form.seo.title || form.title).length} characters. About 60 show in Google.</small>
        </label>
        <label className="field">URL
          <span className="url"><span>{ui.path}/</span><input className="input" aria-label="URL" maxLength={80} value={form.slug} onChange={(event) => change((current) => ({ ...current, slug: event.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") }))} /></span>
          {published && savedSlug && form.slug !== savedSlug && <small className="warn">Changing the URL of a live page breaks links to the old one.</small>}
        </label>
        <label className="field">Meta description
          <textarea className="input" rows={3} maxLength={320} value={form.seo.description} onChange={(event) => seo("description", event.target.value)} />
          <small>{form.seo.description.length} characters. About 155 show in Google. Empty uses the summary.</small>
        </label>
        <label className="field">Meta keywords
          <input className="input" maxLength={400} placeholder="pancreatitis, pancreas pain" value={form.seo.keywords} onChange={(event) => seo("keywords", event.target.value)} />
          <small>Separate with commas.</small>
        </label>
      </section>

      <div className="save-bar">
        <span role="status" className="save-state">{error ? "" : notice || (dirty ? "Unsaved changes" : "")}</span>
        {error && <p className="error" role="alert">{error}</p>}
        {savedSlug && !dirty && <a className="button soft" href={published ? `${ui.path}/${savedSlug}` : `/admin/preview/${kind}/${savedSlug}`} target="_blank" rel="noreferrer"><Icon name="eye" />{published ? "View" : "Preview"}</a>}
        <button type="button" className="button soft" disabled={busy} onClick={() => save("draft")}>{published ? "Unpublish" : "Save draft"}</button>
        <button type="button" className="button solid" disabled={busy} onClick={() => save("published")}>{published ? "Update" : "Publish"}</button>
      </div>
    </form>
  );
}
