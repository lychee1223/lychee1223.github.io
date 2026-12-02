import type { Publication } from "@/data/publication";

export const kawada2026code2figure: Publication = {
  slug: "kawada2026code2figure",
  title:
    "Code2Figure: Generating Implementation-Faithful and Controllable Method Figures from Research Code",
  authors: [
    { name: "Takuro Kawada" },
    { name: "Ryugo Morita" },
    { name: "Ryotaro Shimizu" },
    { name: "Ko Watanabe" },
    { name: "Hitoshi Iyatomi" },
  ],
  date: "2026-11-30",
  category: "preprint",
  venueFull: "arXiv: 2611.40508",
  venueURL: "https://arxiv.org/abs/2611.40508",
  keywords: [
    "Computer Vision",
    "Natural Language Processing",
    "Vision & Language",
    "Dataset & Benchmark",
    "Image Generation",
    "AI for Science",
  ],
  abstract:
    "As coding agents rapidly generate and edit research implementations, researchers increasingly lose their grasp of their own methods. Method figures can restore this grasp, but scientific figure generation reduces manual effort without aligning figures with the code, and software structure visualization draws design diagrams from the code without organizing them for scientific readability. To address both, we introduce Code2Figure, which generates method figures from research repositories via a figure graph, a hierarchy of scientific components and relations grounded in the source code and optionally informed by paper text. We also introduce Code2FigureBench, a benchmark of 550 published papers. Since 31.5% of author-created figures contradict the released code, the benchmark avoids treating them as scientific ground truth, measuring implementation faithfulness under 3,300 controlled code modifications, scope controllability using code-verified checklists at four levels of detail, and visual quality against author-created figures. Code2Figure outperforms ten baselines on all three requirements, while its figure graphs achieve high scientific content coverage and evidence support.",
  relatedLinks: {
    arXiv: "https://arxiv.org/abs/2611.40508",
  },
};
