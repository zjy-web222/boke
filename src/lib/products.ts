export type ProductTab = "rag" | "aigc";

export type ProductItem = {
  id: ProductTab;
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  accent: string;
  features: string[];
};

export const productItems: ProductItem[] = [
  {
    id: "rag",
    label: "RAG",
    title: "检索增强生成",
    description:
      "基于私有知识库和项目数据的问答系统，将文档向量化后检索相关片段，再交给大模型生成分析回答。",
    imageSrc: "/products/RAG.png",
    accent: "#38bdf8",
    features: ["supabase数据检索",  "postgresql数据检索","本地问答检索", "ai流式问答","ollama本地模型"],
  },
  {
    id: "aigc",
    label: "AIGC",
    title: "AI 内容生成",
    description:
      "利用大模型生成文本、图像与多模态内容，辅助创作、设计与内容生产流程。",
    imageSrc: "/products/AIGC.png",
    accent: "#a855f7",
    features: ["comfy-ui工作流", "runningHub云工作流", "ai对话生成", "多模态生成"],
  },
];
