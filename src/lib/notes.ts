import matter from "gray-matter";
import readingTime from "reading-time";
import { prisma } from "@/lib/prisma";
import {
  createSupabaseAdminClient,
  createSupabaseClient,
  NOTES_BUCKET,
} from "@/lib/supabase";

export type NoteListItem = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  publishedAt: Date;
  updatedAt: Date;
  tags: string[];
  readingMinutes: number;
};

export type NoteDetail = NoteListItem & {
  content: string;
  frontmatter: Record<string, unknown>;
};

function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  );
}

async function downloadMarkdown(storagePath: string): Promise<string> {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase Storage is not configured");
  }

  const supabase = process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createSupabaseAdminClient()
    : createSupabaseClient();

  const { data, error } = await supabase.storage
    .from(NOTES_BUCKET)
    .download(storagePath);

  if (error || !data) {
    throw new Error(error?.message ?? "Failed to download markdown file");
  }

  return await data.text();
}

function parseMarkdown(raw: string, fallbackTitle: string) {
  const { content, data } = matter(raw);
  const stats = readingTime(content);

  return {
    content,
    frontmatter: data as Record<string, unknown>,
    readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
    title: typeof data.title === "string" ? data.title : fallbackTitle,
    excerpt:
      typeof data.description === "string"
        ? data.description
        : content.replace(/[#>*`\-\n]/g, " ").slice(0, 120).trim(),
  };
}

export async function getPublishedNotes(): Promise<NoteListItem[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    const notes = await prisma.note.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
    });

    if (notes.length === 0) {
      return [];
    }

    const items = await Promise.all(
      notes.map(async (note) => {
        const raw = await downloadMarkdown(note.storagePath);
        const parsed = parseMarkdown(raw, note.title);

        return {
          id: note.id,
          title: parsed.title ?? note.title,
          slug: note.slug,
          excerpt: note.excerpt ?? parsed.excerpt,
          publishedAt: note.publishedAt,
          updatedAt: note.updatedAt,
          tags: note.tags,
          readingMinutes: parsed.readingMinutes,
        };
      }),
    );

    return items;
  } catch (error) {
    console.error("Failed to fetch notes:", error);
    return [];
  }
}

export async function getNoteBySlug(slug: string): Promise<NoteDetail | null> {
  if (!isDatabaseConfigured()) {
    return null;
  }

  try {
    const note = await prisma.note.findFirst({
      where: { slug, published: true },
    });

    if (!note) {
      return null;
    }

    const raw = await downloadMarkdown(note.storagePath);
    const parsed = parseMarkdown(raw, note.title);

    return {
      id: note.id,
      title: parsed.title ?? note.title,
      slug: note.slug,
      excerpt: note.excerpt ?? parsed.excerpt,
      publishedAt: note.publishedAt,
      updatedAt: note.updatedAt,
      tags: note.tags,
      readingMinutes: parsed.readingMinutes,
      content: parsed.content,
      frontmatter: parsed.frontmatter,
    };
  } catch (error) {
    console.error("Failed to fetch note:", error);
    return null;
  }
}

export async function getNoteSlugs(): Promise<string[]> {
  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    const notes = await prisma.note.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return notes.map((note) => note.slug);
  } catch {
    return [];
  }
}
