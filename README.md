# 个人博客（Next.js + Supabase）

基于 Next.js App Router、Tailwind CSS、React Bits 动画、Prisma 与 Supabase 的个人博客。


## 技术栈

- Next.js 16（App Router）
- Tailwind CSS 4
- React Bits（BlurText / FadeContent / SpotlightCard）
- Prisma 7 + Supabase PostgreSQL
- Supabase Storage（Markdown 文件）
- react-markdown + remark-gfm


## 项目结构

```text
src/
  app/                 # 页面路由
  components/          # UI 与 React Bits 动画组件
  lib/                 # Prisma、Supabase、SEO、笔记逻辑
prisma/
  schema.prisma        # 数据模型
  seed.ts              # 示例数据
content/sample/        # 本地示例 Markdown
```

