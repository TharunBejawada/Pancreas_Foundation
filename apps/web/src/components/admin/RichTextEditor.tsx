"use client";

import { LINK_HREF, type RichNode } from "@pancreas/shared";
import Image from "@tiptap/extension-image";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useState, type ReactNode } from "react";
import Icon from "./Icon";
import { uploadImage } from "./uploadImage";

function Tool({ label, on, onClick, children }: { label: string; on?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="tool" aria-label={label} title={label} aria-pressed={on} onMouseDown={(event) => event.preventDefault()} onClick={onClick}>
      {children}
    </button>
  );
}

function Toolbar({ editor, onError }: { editor: Editor; onError: (message: string) => void }) {
  const on = useEditorState({
    editor,
    selector: ({ editor }) => ({
      h2: editor.isActive("heading", { level: 2 }),
      h3: editor.isActive("heading", { level: 3 }),
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
      link: editor.isActive("link"),
      bullets: editor.isActive("bulletList"),
      numbers: editor.isActive("orderedList"),
      quote: editor.isActive("blockquote"),
    }),
  });
  const chain = () => editor.chain().focus();

  function link() {
    const href = window.prompt("Link address (leave empty to remove)", editor.getAttributes("link").href ?? "https://");
    if (href === null) return;
    if (!href.trim() || href === "https://") return void chain().extendMarkRange("link").unsetLink().run();
    if (!LINK_HREF.test(href.trim())) return onError("Links must start with https://, /, mailto: or tel:");
    chain().extendMarkRange("link").setLink({ href: href.trim() }).run();
  }

  async function image(file?: File) {
    if (!file) return;
    try {
      const src = await uploadImage(file);
      const alt = window.prompt("Describe the image for people who cannot see it") ?? "";
      const title = window.prompt("Caption under the image (optional)") ?? "";
      chain().setImage({ src, alt, title }).run();
    } catch (failure) {
      onError((failure as Error).message);
    }
  }

  return (
    <div className="tools" role="toolbar" aria-label="Formatting">
      <Tool label="Heading" on={on.h2} onClick={() => chain().toggleHeading({ level: 2 }).run()}>H2</Tool>
      <Tool label="Subheading" on={on.h3} onClick={() => chain().toggleHeading({ level: 3 }).run()}>H3</Tool>
      <Tool label="Bold" on={on.bold} onClick={() => chain().toggleBold().run()}><b>B</b></Tool>
      <Tool label="Italic" on={on.italic} onClick={() => chain().toggleItalic().run()}><i>I</i></Tool>
      <Tool label="Link" on={on.link} onClick={link}>Link</Tool>
      <Tool label="Bulleted list" on={on.bullets} onClick={() => chain().toggleBulletList().run()}>• List</Tool>
      <Tool label="Numbered list" on={on.numbers} onClick={() => chain().toggleOrderedList().run()}>1. List</Tool>
      <Tool label="Quote" on={on.quote} onClick={() => chain().toggleBlockquote().run()}>“ ”</Tool>
      <label className="tool" title="Insert image">
        <Icon name="image" />
        <input className="sr-only" type="file" accept="image/png,image/jpeg,image/webp" aria-label="Insert image" onChange={(event) => { void image(event.target.files?.[0]); event.target.value = ""; }} />
      </label>
      <Tool label="Undo" onClick={() => chain().undo().run()}>↶</Tool>
      <Tool label="Redo" onClick={() => chain().redo().run()}>↷</Tool>
    </div>
  );
}

export default function RichTextEditor({ label, value, onChange }: { label: string; value: RichNode; onChange: (value: RichNode) => void }) {
  const [error, setError] = useState("");
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3] }, code: false, codeBlock: false, strike: false, underline: false, horizontalRule: false, link: { openOnClick: false } }),
      Image,
    ],
    content: value,
    immediatelyRender: false,
    editorProps: { attributes: { class: "prose", "aria-label": label, role: "textbox", "aria-multiline": "true" } },
    onUpdate: ({ editor }) => {
      setError("");
      onChange(editor.getJSON() as RichNode);
    },
  });

  return (
    <div className="field">
      <span>{label}</span>
      <div className="editor">
        {editor && <Toolbar editor={editor} onError={setError} />}
        <EditorContent editor={editor} />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </div>
  );
}
