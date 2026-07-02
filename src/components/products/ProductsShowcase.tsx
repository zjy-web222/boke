"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import FadeContent from "@/components/FadeContent/FadeContent";
import { Text, Html, ContactShadows, PresentationControls, Float, Environment, useGLTF } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { productItems, type ProductTab } from "@/lib/products";
import { cn } from "@/lib/utils";

const NotebookScene = dynamic(
  () =>
    import("@/components/products/NotebookScene").then(
      (mod) => mod.NotebookScene,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[420px] items-center justify-center rounded-3xl border border-neutral-800 bg-neutral-950 text-sm text-neutral-500">
        正在加载 3D 场景…
      </div>
    ),
  },
);

export function ProductsShowcase() {
  const [activeTab, setActiveTab] = useState<ProductTab>("rag");
  const activeProduct =
    productItems.find((item) => item.id === activeTab) ?? productItems[0];

  return (
    <section className="flex min-h-[calc(100vh-4rem)] w-full flex-col gap-6 px-4 py-8 md:px-6 lg:flex-row lg:gap-8 lg:py-10">
      {/* 3D 笔记本区域 */}
      <div className="relative min-h-[420px] flex-1 overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 lg:min-h-[calc(100vh-8rem)]">
        <NotebookScene imageSrc={activeProduct.imageSrc} label={activeProduct.label} />
      </div>

      {/* 侧边栏 */}
      <aside className="flex w-full shrink-0 flex-col rounded-3xl border border-neutral-800 bg-neutral-950/90 p-6 backdrop-blur lg:w-[340px] xl:w-[380px]">
        <FadeContent>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            产品模块
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">选择预览</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-400">
            切换下方选项，笔记本屏幕将展示对应产品图片。
          </p>
        </FadeContent>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {productItems.map((item) => {
            const isActive = item.id === activeTab;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "rounded-2xl border px-4 py-3 text-left transition",
                  isActive
                    ? "border-neutral-500 bg-neutral-900 text-white"
                    : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200",
                )}
                aria-pressed={isActive}
              >
                <span
                  className="mb-2 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <span className="block text-sm font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>

        <FadeContent key={activeProduct.id} delay={80} className="mt-8 flex-1">
          <div
            className="rounded-2xl border border-neutral-800 p-5"
            style={{
              background: `linear-gradient(135deg, ${activeProduct.accent}14, transparent 60%)`,
            }}
          >
            <h3 className="text-lg font-semibold text-white">
              {activeProduct.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-neutral-400">
              {activeProduct.description}
            </p>

            <ul className="mt-5 space-y-2">
              {activeProduct.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-neutral-300"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: activeProduct.accent }}
                  />
                  {feature}
                </li>
              ))}
            </ul>

          </div>
        </FadeContent>
      </aside>
    </section>
  );
}
