import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { ArrowUpRight } from "@/components/Icons";
import {
  ADDRESS,
  EDUCATIONAL_SCOPE_NOTICE,
  PHONE_DISPLAY,
  SITE_NAME,
  buildWhatsAppUrl,
  services,
  team,
} from "@/lib/data";
import { getGuideBySlug, getGuidesBySlugs, guides } from "@/lib/guides";
import { getRegionBySlug } from "@/lib/regions";
import { buildArticleGraph, buildPageMetadata } from "@/lib/schema";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return buildPageMetadata({
    title: guide.seoTitle,
    description: guide.metaDescription,
    path: `/conteudos/${guide.slug}`,
    keywords: guide.keywords,
    type: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
    authors: [guide.authorName],
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const schema = buildArticleGraph(guide);
  const author = team.find((member) => member.id === guide.authorId) ?? team[0];
  const relatedServices = services.filter((s) =>
    guide.relatedServiceIds.includes(s.id)
  );
  const relatedRegions = guide.relatedRegionSlugs
    .map((rSlug) => getRegionBySlug(rSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedGuides = getGuidesBySlugs(guide.relatedGuideSlugs);
  const formattedUpdated = guide.updatedAt.split("-").reverse().join("/");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow={`${guide.category.toUpperCase()} · ${guide.readingMinutes} MIN DE LEITURA`}
        title={guide.title}
        italic=""
        description={guide.metaDescription}
      />

      <section className="section-pad">
        <article className="container editorial-article">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/conteudos">Conteúdos</Link>
            <span aria-hidden="true">/</span>
            <span>{guide.shortTitle}</span>
          </nav>

          <div className="article-meta-bar">
            <span>
              Por{" "}
              <Link href={`/equipe#${author.id}`}>
                <strong>{guide.authorName}</strong>
              </Link>{" "}
              — {author.role}
            </span>
            <span>Revisão: {guide.reviewedBy}</span>
            <span>Atualizado em {formattedUpdated}</span>
            <span>Abrangência: {guide.geoScope}</span>
          </div>

          <div className="geo-answer-box">
            <span className="eyebrow">RESPOSTA DIRETA</span>
            <p>{guide.directAnswer}</p>
          </div>

          <div className="takeaways-box">
            <h2>Pontos-chave deste guia</h2>
            <ul>
              {guide.keyTakeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <nav className="toc-box" aria-label="Nesta página">
            <span className="eyebrow">NESTE GUIA</span>
            <ol>
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.heading}</a>
                </li>
              ))}
              <li>
                <a href="#quadro-comparativo">{guide.comparisonTable.caption}</a>
              </li>
              <li>
                <a href="#fontes-oficiais">Fontes e base legal</a>
              </li>
              <li>
                <a href="#duvidas-guia">Perguntas frequentes</a>
              </li>
            </ol>
          </nav>

          {guide.sections.map((section) => (
            <section key={section.id} id={section.id} className="guide-section">
              <h2>{section.heading}</h2>
              <p className="guide-direct-lead">{section.directLead}</p>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="editorial-list">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section id="quadro-comparativo" className="guide-section">
            <h2>{guide.comparisonTable.caption}</h2>
            <div className="table-scroll">
              <table className="editorial-table">
                <caption>{guide.comparisonTable.caption}</caption>
                <thead>
                  <tr>
                    {guide.comparisonTable.headers.map((header) => (
                      <th key={header}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guide.comparisonTable.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) =>
                        index === 0 ? <th key={cell}>{cell}</th> : <td key={cell}>{cell}</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="fontes-oficiais" className="guide-section">
            <h2>Fontes, base legal e referências</h2>
            <ul className="citations-list">
              {guide.citations.map((citation) => (
                <li key={citation.label}>
                  <a href={citation.url} target="_blank" rel="noopener noreferrer">
                    <strong>{citation.label} ↗</strong>
                  </a>
                  <span>{citation.detail}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="duvidas-guia" className="guide-section">
            <h2>Perguntas frequentes</h2>
            <Faq items={guide.faqs} idPrefix={`guide-${guide.slug}`} />
          </section>

          <aside className="author-card" aria-label="Sobre a autora">
            <span className="eyebrow">AUTORIA E CREDENCIAIS</span>
            <h3>{author.name}</h3>
            <p className="author-role">{guide.authorRole}</p>
            <p>{author.bio}</p>
            <Link href="/equipe" className="text-link">
              Conhecer toda a equipe do {SITE_NAME} <ArrowUpRight size={15} />
            </Link>
          </aside>

          <div className="editorial-note-box">
            <p style={{ marginBottom: 0 }}>
              <strong>Aviso importante:</strong> {EDUCATIONAL_SCOPE_NOTICE} Atendimento presencial
              em {ADDRESS.full}.
            </p>
          </div>

          <div className="region-cta-box">
            <div>
              <span className="eyebrow">APOIO PRESENCIAL EM SANTOS (BAIXADA E LITORAL SP)</span>
              <h3>Precisa conversar sobre o caso do seu filho?</h3>
              <p>
                Nossa equipe acolhe famílias de toda a Baixada Santista, Litoral e Estado de São
                Paulo presencialmente na Vila São Jorge (Santos), mediante agendamento.
              </p>
            </div>
            <div className="inline-actions">
              <Link href="/contato" className="button button-dark">
                Iniciar uma conversa <ArrowUpRight size={17} />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Olá! Li o guia "${guide.shortTitle}" no site do Núcleo Afetar e gostaria de conversar com a equipe.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                WhatsApp {PHONE_DISPLAY} ↗
              </a>
            </div>
          </div>

          {relatedServices.length > 0 && (
            <div className="guide-section">
              <h2>Atendimentos relacionados</h2>
              <div className="related-links-grid">
                {relatedServices.map((service) => (
                  <Link
                    href={`/servicos/${service.id}`}
                    key={service.id}
                    className="related-card"
                  >
                    <span className="eyebrow">ATENDIMENTO {service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="text-link">
                      Saiba como funciona <ArrowUpRight size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedRegions.length > 0 && (
            <div className="neighbor-links">
              <span className="eyebrow">ATENDIMENTO PRESENCIAL PARA FAMÍLIAS DE</span>
              <div className="neighbor-pills">
                {relatedRegions.map((region) => (
                  <Link
                    href={`/regioes/${region.slug}`}
                    key={region.slug}
                    className="neighbor-pill"
                  >
                    {region.name} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedGuides.length > 0 && (
            <div className="guide-section">
              <h2>Continue lendo</h2>
              <div className="related-links-grid">
                {relatedGuides.map((item) => (
                  <Link
                    href={`/conteudos/${item.slug}`}
                    key={item.slug}
                    className="related-card"
                  >
                    <span className="eyebrow">{item.category}</span>
                    <h3>{item.title}</h3>
                    <span className="text-link">
                      Ler guia <ArrowUpRight size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>
    </>
  );
}
