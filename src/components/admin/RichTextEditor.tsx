
import { useRef, useState, type ChangeEvent } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";

import { IMAGE_ACCEPT, uploadImage } from "../../lib/uploads";

import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Image as ImageIcon,
  Upload,
  Undo,
  Redo,
} from "lucide-react";

type RichTextEditorProps = {
  content: Record<string, unknown>;
  onChange: (content: Record<string, unknown>) => void;
  onUploadingChange: (uploading: boolean) => void;
};

function RichTextEditor({
  content,
  onChange,
  onUploadingChange,
}: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const editor = useEditor({
    extensions: [
      // Link is configured separately below.
      StarterKit.configure({ link: false }),
      Image,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-[var(--color-burgundy)] underline",
        },
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getJSON() as Record<string, unknown>);
    },
    editorProps: {
      attributes: {
        class:
          "min-h-[400px] px-5 py-4 focus:outline-none article-content",
      },
    },
  });

  if (!editor) {
    return null;
  }

  const addLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL:", previousUrl);

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url })
      .run();
  };

  const addImage = () => {
    const url = window.prompt("Enter image URL:");

    if (!url) return;

    editor.chain().focus().setImage({ src: url }).run();
  };

  const handleImageFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploading(true);
    onUploadingChange(true);
    setUploadError("");

    try {
      const src = await uploadImage(file);
      editor.chain().focus().setImage({ src }).run();
    } catch (err) {
      console.error(err);
      setUploadError(
        err instanceof Error ? err.message : "Unable to upload this image."
      );
    } finally {
      setUploading(false);
      onUploadingChange(false);
    }
  };

  const toolbarButtonClass = (active = false) =>
    `p-2 transition-colors ${
      active
        ? "bg-[var(--color-burgundy)] text-white"
        : "text-[var(--color-ink)] hover:bg-black/10"
    }`;

  return (
    <div className="border border-[var(--color-ink)]/20 bg-[var(--color-paper-light)]">
      <div className="flex flex-wrap items-center gap-1 border-b border-[var(--color-ink)]/20 p-2">
        <button
          type="button"
          title="Bold"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={toolbarButtonClass(editor.isActive("bold"))}
        >
          <Bold size={17} />
        </button>

        <button
          type="button"
          title="Italic"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={toolbarButtonClass(editor.isActive("italic"))}
        >
          <Italic size={17} />
        </button>

        <button
          type="button"
          title="Strikethrough"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={toolbarButtonClass(editor.isActive("strike"))}
        >
          <Strikethrough size={17} />
        </button>

        <div className="mx-1 h-6 border-l border-black/20" />

        <button
          type="button"
          title="Heading 2"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={toolbarButtonClass(
            editor.isActive("heading", { level: 2 })
          )}
        >
          <Heading2 size={17} />
        </button>

        <button
          type="button"
          title="Heading 3"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={toolbarButtonClass(
            editor.isActive("heading", { level: 3 })
          )}
        >
          <Heading3 size={17} />
        </button>

        <div className="mx-1 h-6 border-l border-black/20" />

        <button
          type="button"
          title="Bullet list"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={toolbarButtonClass(editor.isActive("bulletList"))}
        >
          <List size={17} />
        </button>

        <button
          type="button"
          title="Numbered list"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={toolbarButtonClass(editor.isActive("orderedList"))}
        >
          <ListOrdered size={17} />
        </button>

        <button
          type="button"
          title="Blockquote"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={toolbarButtonClass(editor.isActive("blockquote"))}
        >
          <Quote size={17} />
        </button>

        <div className="mx-1 h-6 border-l border-black/20" />

        <button
          type="button"
          title="Add link"
          onClick={addLink}
          className={toolbarButtonClass(editor.isActive("link"))}
        >
          <LinkIcon size={17} />
        </button>

        <button
          type="button"
          title="Add image from URL"
          onClick={addImage}
          className={toolbarButtonClass()}
        >
          <ImageIcon size={17} />
        </button>

        <button
          type="button"
          title="Upload image"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className={`${toolbarButtonClass()} disabled:opacity-30`}
        >
          <Upload size={17} />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept={IMAGE_ACCEPT}
          onChange={handleImageFile}
          className="hidden"
        />

        <div className="mx-1 h-6 border-l border-black/20" />

        <button
          type="button"
          title="Undo"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="p-2 text-[var(--color-ink)] hover:bg-black/10 disabled:opacity-30"
        >
          <Undo size={17} />
        </button>

        <button
          type="button"
          title="Redo"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="p-2 text-[var(--color-ink)] hover:bg-black/10 disabled:opacity-30"
        >
          <Redo size={17} />
        </button>
      </div>

      {uploading && <p className="px-5 pt-3 text-sm">Uploading image...</p>}
      {uploadError && (
        <p role="alert" className="px-5 pt-3 text-sm text-red-800">
          {uploadError}
        </p>
      )}

      <EditorContent editor={editor} />
    </div>
  );
}

export default RichTextEditor;
