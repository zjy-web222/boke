import Link from "next/link";
import BlurText from "@/components/BlurText/BlurText";
import FadeContent from "@/components/FadeContent/FadeContent";
import SpotlightCard from "@/components/SpotlightCard/SpotlightCard";
import { getPublishedNotes } from "@/lib/notes";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "笔记",
  description: "浏览个人博客中的技术笔记、学习记录与思考沉淀。",
  path: "/notes",
});

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export default async function NotesPage() {
  const notes = await getPublishedNotes();

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
      <BlurText
        text="笔记"
        className="text-4xl font-semibold tracking-tight text-white md:text-5xl"
        delay={100}
      />
      <FadeContent className="mt-4 max-w-2xl">
        <p className="text-neutral-400">
          记录学习与实践过程中的思考与总结。
        </p>
      </FadeContent>

      {notes.length === 0 ? (
        <FadeContent className="mt-12">
          <SpotlightCard className="max-w-2xl">
            <h2 className="text-xl font-medium text-white">还没有笔记</h2>
            <p className="mt-3 text-neutral-400">
              在 Supabase Storage 上传 Markdown 文件，并在数据库中创建对应记录后即可显示。
            </p>
          </SpotlightCard>
        </FadeContent>
      ) : (
        <ul className="mt-12 grid gap-6">
          {notes.map((note, index) => (
            <li key={note.id}>
              <FadeContent delay={index * 80}>
                <SpotlightCard>
                  <article>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500">
                      <time dateTime={note.publishedAt.toISOString()}>
                        {formatDate(note.publishedAt)}
                      </time>
                      <span>·</span>
                      <span>{note.readingMinutes} 分钟阅读</span>
                    </div>

                    <h2 className="mt-3 text-2xl font-semibold text-white">
                      <Link
                        href={`/notes/${note.slug}`}
                        className="transition hover:text-sky-400"
                      >
                        {note.title}
                      </Link>
                    </h2>

                    {note.excerpt ? (
                      <p className="mt-3 max-w-3xl leading-7 text-neutral-400">
                        {note.excerpt}
                      </p>
                    ) : null}

                    {note.tags.length > 0 ? (
                      <ul className="mt-5 flex flex-wrap gap-2">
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
                  </article>
                </SpotlightCard>
              </FadeContent>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
