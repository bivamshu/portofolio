
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";

type ArticleContentProps = {
  content: Record<string, unknown>;
};

function ArticleContent({ content }: ArticleContentProps) {
  const editor = useEditor({
    extensions: [
      // Link is configured separately below.
      StarterKit.configure({ link: false }),
      Image.configure({
        HTMLAttributes: {
          class: "my-10 mx-auto max-w-full h-auto",
        },
      }),
      Link.configure({
        openOnClick: true,
        HTMLAttributes: {
          class: "text-[var(--color-burgundy)] underline",
          target: "_blank",
          rel: "noopener noreferrer",
        },
      }),
    ],
    content,
    editable: false,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "focus:outline-none",
      },
    },
  });

  return (
    <div className="article-content">
      {editor && <EditorContent editor={editor} />}
    </div>
  );
}

export default ArticleContent;
