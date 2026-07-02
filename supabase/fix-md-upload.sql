-- 若 .md 上传失败，在 SQL Editor 运行此脚本修复 bucket 限制
UPDATE storage.buckets
SET allowed_mime_types = NULL
WHERE id = 'notes';

-- 确认 bucket 存在且为 public
SELECT id, name, public, allowed_mime_types
FROM storage.buckets
WHERE id = 'notes';
