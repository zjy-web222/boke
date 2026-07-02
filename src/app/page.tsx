import Link from "next/link";
import BlurText from "@/components/BlurText/BlurText";
import FadeContent from "@/components/FadeContent/FadeContent";
import SpotlightCard from "@/components/SpotlightCard/SpotlightCard";
import LiquidEther from "@/components/LiquidEther/LiquidEther";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProfile } from "@/lib/profile";
import { createPageMetadata, createPersonJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "首页",
  description: siteConfig.description,
  path: "/",
});

export default async function HomePage() {
  const profile = await getProfile();

  return (
    <>
      <JsonLd data={createPersonJsonLd(profile)} />

      <section className="relative overflow-hidden min-h-screen">
        <LiquidEther
          colors={['#5227FF', '#FF9FFC', '#B497CF']}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.12),transparent_35%)]" />

        <div className="relative mx-auto max-w-5xl px-6 py-20 md:py-28">
          <BlurText
            text={`你好，我是 ${profile.name}`}
            className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl"
            delay={80}
          />

          <FadeContent blur duration={900} className="mt-8 max-w-2xl">
            <p className="text-lg leading-8 text-neutral-300 md:text-xl">
              {profile.title}
            </p>
            <p className="mt-4 text-base leading-7 text-neutral-400">
              {profile.bio}
            </p>
          </FadeContent>

          <FadeContent delay={150} className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/notes"
              className="rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
            >
              阅读笔记
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-neutral-700 px-6 py-3 text-sm font-medium text-neutral-200 transition hover:border-neutral-500 hover:bg-neutral-900"
            >
              查看产品
            </Link>
          </FadeContent>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <FadeContent delay={100}>
              <SpotlightCard>
                <p className="text-sm text-neutral-400">所在地</p>
                <p className="mt-2 text-lg font-medium text-white">
                  {profile.location ?? "未填写"}
                </p>
              </SpotlightCard>
            </FadeContent>

            <FadeContent delay={200}>
              <SpotlightCard spotlightColor="rgba(56, 189, 248, 0.18)">
                <p className="text-sm text-neutral-400">邮箱</p>
                <p className="mt-2 text-lg font-medium text-white">
                  {profile.email ?? "未填写"}
                </p>
              </SpotlightCard>
            </FadeContent>

            <FadeContent delay={300}>
              <SpotlightCard spotlightColor="rgba(168, 85, 247, 0.18)">
                <p className="text-sm text-neutral-400">GitHub</p>
                {profile.github ? (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-lg font-medium text-sky-400 transition hover:text-sky-300"
                  >
                    @zjy-web222
                  </a>
                ) : (
                  <p className="mt-2 text-lg font-medium text-white">未填写</p>
                )}
              </SpotlightCard>
            </FadeContent>
          </div>
        </div>
      </section>
    </>
  );
}
