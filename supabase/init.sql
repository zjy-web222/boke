-- ============================================================
-- 个人博客 Supabase 初始化 SQL
-- 用法：Supabase Dashboard -> SQL Editor -> New query -> 粘贴运行
-- ============================================================

-- 1. 个人信息表（首页展示）
CREATE TABLE IF NOT EXISTS "Profile" (
  "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'default',
  "name" TEXT NOT NULL,
  "title" TEXT,
  "bio" TEXT NOT NULL,
  "avatarUrl" TEXT,
  "email" TEXT,
  "github" TEXT,
  "twitter" TEXT,
  "location" TEXT,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. 笔记元数据表（Markdown 文件在 Storage，这里只存索引信息）
CREATE TABLE IF NOT EXISTS "Note" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "title" TEXT NOT NULL,
  "slug" TEXT NOT NULL UNIQUE,
  "excerpt" TEXT,
  "storagePath" TEXT NOT NULL,
  "published" BOOLEAN NOT NULL DEFAULT TRUE,
  "publishedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "tags" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[]
);

CREATE INDEX IF NOT EXISTS "Note_published_publishedAt_idx"
  ON "Note" ("published", "publishedAt" DESC);

-- 3. 自动更新 updatedAt（可选，但推荐）
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW."updatedAt" = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS profile_updated_at ON "Profile";
CREATE TRIGGER profile_updated_at
  BEFORE UPDATE ON "Profile"
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS note_updated_at ON "Note";
CREATE TRIGGER note_updated_at
  BEFORE UPDATE ON "Note"
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 4. 示例个人信息
INSERT INTO "Profile" (
  "id", "name", "title", "bio", "email", "github", "location"
) VALUES (
  'default',
  'ZJY',
  '写作者',
  '记录思考、分享笔记与阅读体会。这里是我的个人主页，欢迎浏览笔记与作品。',
  '3193941960@qq.com',
  'https://github.com/zjy-web222',
  '中国北京'
)
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "title" = EXCLUDED."title",
  "bio" = EXCLUDED."bio",
  "email" = EXCLUDED."email",
  "github" = EXCLUDED."github",
  "location" = EXCLUDED."location",
  "updatedAt" = NOW();

-- 5. 示例笔记记录（对应 Storage 里的 .md 文件名）
INSERT INTO "Note" (
  "id", "title", "slug", "excerpt", "storagePath", "tags"
) VALUES
(
  'note_nestjs',
  'NestJS 学习笔记',
  'nestjs',
  'NestJS 核心概念、模块结构与常用开发模式的个人学习记录。',
  'nestjs.md',
  ARRAY['NestJS', 'Node.js', '后端']
),
(
  'note_nextjs',
  'Next.js 学习笔记',
  'nextjs',
  'Next.js App Router、渲染模式与 SEO 优化的个人学习记录。',
  'nextjs.md',
  ARRAY['Next.js', 'React', '前端']
),
(
  'note_langchainjs',
  'LangChain.js 学习笔记',
  'langchainjs',
  'LangChain.js 核心组件、链式调用与 RAG 应用的个人学习记录。',
  'langchainjs.md',
  ARRAY['LangChain', 'AI', 'JavaScript']
)
ON CONFLICT ("slug") DO UPDATE SET
  "title" = EXCLUDED."title",
  "excerpt" = EXCLUDED."excerpt",
  "storagePath" = EXCLUDED."storagePath",
  "tags" = EXCLUDED."tags",
  "updatedAt" = NOW();

-- 删除示例笔记（若之前已插入）
DELETE FROM "Note" WHERE "slug" = 'welcome';

-- 6. 查看结果
SELECT * FROM "Profile";
SELECT "slug", "title", "storagePath", "tags" FROM "Note" ORDER BY "publishedAt" DESC;
