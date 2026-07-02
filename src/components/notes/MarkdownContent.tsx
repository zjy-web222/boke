import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

type MarkdownContentProps = {
  content: string;
};

export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <article className="prose prose-invert prose-neutral max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-a:text-sky-400 prose-code:text-sky-300 prose-pre:bg-neutral-900 prose-pre:border prose-pre:border-neutral-800">
      <Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
    </article>
  );
}
