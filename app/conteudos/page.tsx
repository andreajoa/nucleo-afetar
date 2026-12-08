import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ArrowUpRight } from "@/components/Icons";
import { CONTENT_UPDATED_AT, EXTERNAL_ARTICLES, SITE_NAME } from "@/lib/data";
import { GUIDE_CATEGORIES, getGuidesByCategory, guides } from "@/lib/guides";
import { buildCollectionGraph, buildPageMetadata } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Conteúdos e guias sobre neuropsicopedagogia, inclusão e aprendizagem (SP)",
  description:
    "Central de guias práticos do Programa Núcleo Afetar: diferença entre psicopedagogo e neuropsicopedagogo, alfabetização, autismo, TDAH, direitos escolares em São Paulo (PEI, AEE, Lei 14.254) e rotina de estudos.",
  path: "/conteudos",
  keywords: [
    "guias neuropsicopedagogia São Paulo",
    "dificuldade de aprendizagem infantil o que fazer",
    "direitos autismo TDAH escola São Paulo",
    "orientação parental rotina de estudos",
    "conteúdos Margareth Almeida Núcleo Afetar",
  ],
});

export default function ConteudosPage() {
  const schema = buildCollectionGraph({
    path: "/conteudos",
    name: `Central de Conteúdos e Guias — ${SITE_NAME}`,
    description:
      "Guias autorais em linguagem clara sobre neuropsicopedagogia, alfabetização, autismo, TDAH, direitos escolares em São Paulo e orientação parental.",
    breadcrumbName: "Conteúdos",
    items: guides.map((guide) => ({
      name: guide.title,
      path: `/conteudos/${guide.slug}`,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="CONHECIMENTO QUE ACOLHE E ORIENTA"
        title="Guias claros para famílias."
        italic="Base científica e vida real."
        description="Reunimos respostas diretas para as dúvidas mais comuns de pais e responsáveis no Estado de São Paulo e na Baixada Santista sobre alfabetização, neuropsicopedagogia, autismo, TDAH, direitos escolares e rotina de estudos."
      />

      <section className="section-pad">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span>Conteúdos e guias</span>
          </nav>

          <div className="geo-answer-box">
            <span className="eyebrow">CENTRAL DE CONHECIMENTO · {guides.length} GUIAS AUTORAIS</span>
            <p>
              Todos os guias abaixo são produzidos por{" "}
              <strong>Margareth Almeida</strong> (pedagoga, neuropsicopedagoga, pós-graduada em
              Neuropsicopedagogia, Educação Inclusiva e ABA, mestranda em Educação Inclusiva) com
              revisão da equipe educacional do {SITE_NAME}, fundamentados na legislação brasileira e
              paulista (LDB, BNCC, LBI, Lei 12.764/2012, Lei 14.254/2021 e Lei Estadual SP
              17.465/2021).
            </p>
            <div className="geo-meta-strip">
              <span>Autoria verificável</span>
              <span>Foco: Estado de SP e Litoral Paulista</span>
              <span>Atualizado em {CONTENT_UPDATED_AT.split("-").reverse().join("/")}</span>
            </div>
          </div>

          <nav className="category-jump-nav" aria-label="Navegar por tema">
            {GUIDE_CATEGORIES.map((category) => (
              <a key={category.slug} href={`#${category.slug}`} className="neighbor-pill">
                {category.label}
              </a>
            ))}
            <a href="#publicacoes-externas" className="neighbor-pill">
              Publicações na imprensa
            </a>
          </nav>

          {GUIDE_CATEGORIES.map((category) => {
            const categoryGuides = getGuidesByCategory(category.slug);
            return (
              <div
                key={category.slug}
                id={category.slug}
                className="guide-category-block"
              >
                <div className="guide-category-head">
                  <span className="eyebrow">{category.label.toUpperCase()}</span>
                  <h2>{category.label}</h2>
                  <p>{category.description}</p>
                </div>
                <div className="content-grid">
                  {categoryGuides.map((guide, idx) => (
                    <Link
                      key={guide.slug}
                      href={`/conteudos/${guide.slug}`}
                      className="article-card"
                    >
                      <span className="article-index">
                        {String(idx + 1).padStart(2, "0")} · {guide.readingMinutes} min
                      </span>
                      <span className="eyebrow">{guide.category}</span>
                      <h3>{guide.title}</h3>
                      <p className="article-card-summary">{guide.directAnswer}</p>
                      <span className="text-link">
                        Ler guia completo <ArrowUpRight size={16} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-pad pale-section" id="publicacoes-externas">
        <div className="container">
          <div className="guide-category-head">
            <span className="eyebrow">PUBLICAÇÕES EXTERNAS DE MARGARETH ALMEIDA</span>
            <h2>Artigos publicados na imprensa</h2>
            <p>
              Textos assinados por nossa fundadora publicados no portal O Centro-Oeste (a leitura
              abre em uma nova aba).
            </p>
          </div>
          <div className="content-grid">
            {EXTERNAL_ARTICLES.map((article, i) => (
              <a
                key={article.title}
                href={article.url}
                className="article-card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="article-index">0{i + 1} · {article.publisher}</span>
                <span className="eyebrow">{article.category}</span>
                <h3>{article.title}</h3>
                <span className="text-link">
                  Ler artigo externo <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
