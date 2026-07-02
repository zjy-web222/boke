import Link from "next/link";
import { notFound } from "next/navigation";
import FadeContent from "@/components/FadeContent/FadeContent";
import { MarkdownContent } from "@/components/notes/MarkdownContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { getNoteBySlug, getNoteSlugs } from "@/lib/notes";
import { createArticleJsonLd, createPageMetadata } from "@/lib/seo";

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getNoteSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    return createPageMetadata({
      title: "笔记未找到",
      description: "请求的笔记不存在或尚未发布。",
      path: `/notes/${slug}`,
    });
  }

  return createPageMetadata({
    title: note.title,
    description: note.excerpt ?? note.title,
    path: `/notes/${note.slug}`,
    type: "article",
    publishedTime: note.publishedAt.toISOString(),
    modifiedTime: note.updatedAt.toISOString(),
    tags: note.tags,
  });
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export default async function NoteDetailPage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={createArticleJsonLd({
          title: note.title,
          description: note.excerpt ?? note.title,
          slug: note.slug,
          publishedAt: note.publishedAt,
          updatedAt: note.updatedAt,
          tags: note.tags,
        })}
      />

      <article className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        <FadeContent>
          <Link
            href="/notes"
            className="text-sm text-neutral-500 transition hover:text-neutral-300"
          >
            ← 返回笔记列表
          </Link>

          <header className="mt-8 border-b border-neutral-800 pb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500">
              <time dateTime={note.publishedAt.toISOString()}>
                {formatDate(note.publishedAt)}
              </time>
              <span>·</span>
              <span>{note.readingMinutes} 分钟阅读</span>
            </div>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              {note.title}
            </h1>

            {note.excerpt ? (
              <p className="mt-4 text-lg leading-8 text-neutral-400">
                {note.excerpt}
              </p>
            ) : null}

            {note.tags.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2">
                {note.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </header>

          <div className="mt-10">
            <MarkdownContent content={note.content} />
          </div>
        </FadeContent>
      </article>
    </>
  );
}
