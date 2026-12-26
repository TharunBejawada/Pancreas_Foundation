"use client";

import { useState } from "react";
import type { Submission } from "@/server/submissions";
import Icon from "./Icon";
import Modal from "./Modal";
import { EmptyState } from "./ui";

const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

/** Everything here was typed by the public, so it is only ever rendered as text. */
export default function SubmissionList({ items, searchable = false }: { items: Submission[]; searchable?: boolean }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Submission>();
  const needle = query.trim().toLowerCase();
  const shown = needle
    ? items.filter((item) => [item.name, item.email, item.phone, item.topic, item.message].some((value) => value?.toLowerCase().includes(needle)))
    : items;

  return (
    <>
      {searchable && (
        <div className="search" style={{ marginBottom: 8 }}>
          <Icon name="search" />
          <input className="input" type="search" aria-label="Search this page" placeholder="Search this page" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
      )}
      {!shown.length ? (
        <EmptyState icon="inbox">{needle ? "Nothing on this page matches your search." : "Nothing here yet."}</EmptyState>
      ) : (
        <ul className="list">
          {shown.map((item) => {
            const title = item.name ?? item.email ?? "Unknown";
            const content = (
              <>
                <span className="avatar" aria-hidden="true">{title[0]}</span>
                <span className="row-main">
                  <b>{title}</b>
                  <span>{item.type === "contact" ? item.message : "Subscribed to the newsletter"}</span>
                </span>
                <span className="row-meta">
                  {day.format(new Date(item.createdAt))}
                  {item.topic && <span className="badge">{item.role}</span>}
                </span>
              </>
            );
            return (
              <li key={item.id}>
                {item.type === "contact" ? <button type="button" className="row" onClick={() => setOpen(item)}>{content}</button> : <div className="row">{content}</div>}
              </li>
            );
          })}
        </ul>
      )}
      {open && (
        <Modal label={`Message from ${open.name}`} onClose={() => setOpen(undefined)}>
          <div className="dialog-head">
            <span className="avatar" aria-hidden="true">{open.name?.[0]}</span>
            <div>
              <h2>{open.name}</h2>
              <span className="badge">{open.role}</span>
            </div>
            <button type="button" className="icon-button" aria-label="Close" onClick={() => setOpen(undefined)}><Icon name="close" /></button>
          </div>
          <dl className="facts">
            <dt>Received</dt><dd>{when.format(new Date(open.createdAt))} IST</dd>
            <dt>Phone</dt><dd>{open.phone}</dd>
            <dt>Email</dt><dd>{open.email || "Not given"}</dd>
            <dt>Language</dt><dd>{open.language}</dd>
            <dt>About</dt><dd>{open.topic}</dd>
          </dl>
          <p className="quote">{open.message}</p>
          <div className="row-actions">
            <a className="button solid" href={`tel:${open.phone?.replace(/[^+0-9]/g, "")}`}><Icon name="phone" />Call</a>
            {open.email && <a className="button soft" href={`mailto:${encodeURIComponent(open.email)}`}><Icon name="mail" />Email</a>}
          </div>
        </Modal>
      )}
    </>
  );
}
