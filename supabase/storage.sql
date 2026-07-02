-- ============================================================
-- Supabase Storage：存放 Markdown 笔记文件
-- 在 init.sql 之后运行，或在 Dashboard -> Storage 手动创建
-- ============================================================

-- 1. 创建 public bucket（名字必须是 notes，与 .env 中 SUPABASE_NOTES_BUCKET 一致）
-- 注意：不要限制 allowed_mime_types，否则 .md 在 Windows 上可能因 MIME 识别不准而上传失败
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'notes',
  'notes',
  true,
  5242880,
  NULL
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  allowed_mime_types = NULL;

-- 2. 允许所有人读取 notes bucket 中的文件（博客公开访问）
DROP POLICY IF EXISTS "Public read notes bucket" ON storage.objects;
CREATE POLICY "Public read notes bucket"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'notes');

-- 3. 允许已登录用户上传（可选；若只在 Dashboard 手动上传可跳过）
DROP POLICY IF EXISTS "Authenticated upload notes bucket" ON storage.objects;
CREATE POLICY "Authenticated upload notes bucket"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'notes');

DROP POLICY IF EXISTS "Authenticated update notes bucket" ON storage.objects;
CREATE POLICY "Authenticated update notes bucket"
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'notes');

DROP POLICY IF EXISTS "Authenticated delete notes bucket" ON storage.objects;
CREATE POLICY "Authenticated delete notes bucket"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'notes');

-- 4. 查看 bucket 是否创建成功
SELECT id, name, public FROM storage.buckets WHERE id = 'notes';
