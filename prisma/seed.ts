import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.profile.upsert({
    where: { id: "default" },
    update: {
      name: "ZJY",
      title: "写作者",
      bio: "记录思考、分享笔记与阅读体会。这里是我的个人主页，欢迎浏览笔记与作品。",
      email: "3193941960@qq.com",
      github: "https://github.com/zjy-web222",
      location: "中国北京",
    },
    create: {
      id: "default",
      name: "ZJY",
      title: "写作者",
      bio: "记录思考、分享笔记与阅读体会。这里是我的个人主页，欢迎浏览笔记与作品。",
      email: "3193941960@qq.com",
      github: "https://github.com/zjy-web222",
      location: "中国北京",
    },
  });

  const notes = [
    {
      title: "NestJS 学习笔记",
      slug: "nestjs",
      excerpt: "NestJS 核心概念、模块结构与常用开发模式的个人学习记录。",
      storagePath: "nestjs.md",
      tags: ["NestJS", "Node.js", "后端"],
    },
    {
      title: "Next.js 学习笔记",
      slug: "nextjs",
      excerpt: "Next.js App Router、渲染模式与 SEO 优化的个人学习记录。",
      storagePath: "nextjs.md",
      tags: ["Next.js", "React", "前端"],
    },
    {
      title: "LangChain.js 学习笔记",
      slug: "langchainjs",
      excerpt: "LangChain.js 核心组件、链式调用与 RAG 应用的个人学习记录。",
      storagePath: "langchainjs.md",
      tags: ["LangChain", "AI", "JavaScript"],
    },
  ];

  for (const note of notes) {
    await prisma.note.upsert({
      where: { slug: note.slug },
      update: note,
      create: note,
    });
  }

  console.log("Seed completed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
