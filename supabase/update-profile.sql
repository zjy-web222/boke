-- 更新首页个人信息，并删除示例笔记 welcome
-- 在 Supabase SQL Editor 中运行

UPDATE "Profile"
SET
  "name" = 'ZJY',
  "title" = '写作者',
  "bio" = '记录思考、分享笔记与阅读体会。这里是我的个人主页，欢迎浏览笔记与作品。',
  "email" = '3193941960@qq.com',
  "github" = 'https://github.com/zjy-web222',
  "location" = '中国北京',
  "updatedAt" = NOW()
WHERE "id" = 'default';

DELETE FROM "Note" WHERE "slug" = 'welcome';

SELECT * FROM "Profile";
SELECT "slug", "title" FROM "Note" ORDER BY "publishedAt" DESC;
