export type GuideCategorySlug =
  | "neuropsicopedagogia"
  | "alfabetizacao-aprendizagem"
  | "inclusao-direitos-sp"
  | "orientacao-parental";

export type GuideSection = {
  id: string;
  heading: string;
  directLead: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type GuideCitation = {
  label: string;
  detail: string;
  url: string;
};

export type GuideArticle = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  categorySlug: GuideCategorySlug;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  authorId: string;
  authorName: string;
  authorRole: string;
  reviewedBy: string;
  geoScope: string;
  directAnswer: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  comparisonTable: GuideTable;
  citations: GuideCitation[];
  faqs: { q: string; a: string }[];
  relatedServiceIds: string[];
  relatedRegionSlugs: string[];
  relatedGuideSlugs: string[];
};

export const GUIDE_CATEGORIES: {
  slug: GuideCategorySlug;
  label: string;
  description: string;
}[] = [
  {
    slug: "neuropsicopedagogia",
    label: "Neuropsicopedagogia",
    description: "Diferenças entre profissões, sinais de alerta, escolha do acompanhamento e propósito social na Baixada Santista.",
  },
  {
    slug: "alfabetizacao-aprendizagem",
    label: "Alfabetização e Aprendizagem",
    description: "Leitura, escrita, matemática, discalculia e caminhos práticos quando a criança trava na escola.",
  },
  {
    slug: "inclusao-direitos-sp",
    label: "Inclusão e Direitos em SP",
    description: "Autismo (TEA), TDAH, dislexia, PEI, AEE, profissional de apoio e legislação aplicada às escolas do Estado de São Paulo.",
  },
  {
    slug: "orientacao-parental",
    label: "Orientação Parental e Rotina",
    description: "Lição de casa sem brigas, rotina de estudos e parceria construtiva entre família e escola.",
  },
];
