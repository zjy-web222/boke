export const siteConfig = {
  name: "ZJY的博客",
  title: "ZJY的博客 | 首页",
  description:
    "记录思考、分享笔记与产品的个人空间。专注技术写作、学习笔记与创意实践。",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "zh-CN",
  author: {
    name: "ZJY",
    title: "创作者 全栈开发工程师",
    bio: "记录思考、分享笔记与阅读体会。这里是我的个人主页，欢迎浏览笔记与作品。",
    email: "3193941960@qq.com",
    github: "https://github.com/zjy-web222",
    twitter: "",
    location: "中国 北京",
    avatarUrl: "",
  },
  nav: [
    { href: "/", label: "首页" },
    { href: "/notes", label: "笔记" },
    { href: "/products", label: "产品" },
  ],
} as const;
