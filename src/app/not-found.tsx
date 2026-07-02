import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-start justify-center px-6 py-20">
      <p className="text-sm text-neutral-500">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">页面不存在</h1>
      <p className="mt-4 text-neutral-400">你访问的内容可能已被移动或删除。</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
      >
        返回首页
      </Link>
    </section>
  );
}
