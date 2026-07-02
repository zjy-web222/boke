import { ProductsShowcase } from "@/components/products/ProductsShowcase";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "产品",
  description:
    "展示 RAG 与 AIGC 产品预览。三维笔记本场景中通过 iframe 嵌入产品页面。",
  path: "/products",
});

export default function ProductsPage() {
  return <ProductsShowcase />;
}
