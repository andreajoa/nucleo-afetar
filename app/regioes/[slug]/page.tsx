import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { ArrowUpRight, MapPin } from "@/components/Icons";
import {
  ADDRESS,
  CONTENT_UPDATED_AT,
  EDUCATIONAL_SCOPE_NOTICE,
  PHONE_DISPLAY,
  SITE_NAME,
  buildWhatsAppUrl,
  services,
} from "@/lib/data";
import { getRegionBySlug, regionPages } from "@/lib/regions";
import { getGuidesBySlugs } from "@/lib/guides";
import { buildPageMetadata, buildRegionGraph } from "@/lib/schema";

export function generateStaticParams() {
  return regionPages.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegionBySlug(slug);
  if (!region) return {};
  return buildPageMetadata({
    title: region.seoTitle,
    description: region.metaDescription,
    path: `/regioes/${region.slug}`,
    keywords: region.keywords,
  });
}

export default async function RegionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegionBySlug(slug);
  if (!region) notFound();

  const schema = buildRegionGraph(region);
  const highlightedServices = services.filter((s) =>
    region.highlightedServiceIds.includes(s.id)
  );
  const relatedGuides = getGuidesBySlugs(region.relatedGuideSlugs);
  const neighbors = region.neighborSlugs
    .map((nSlug) => getRegionBySlug(nSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const mapsDirUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    ADDRESS.mapsQuery
  )}`;
  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Sou de ${region.name} e gostaria de saber mais sobre os atendimentos presenciais do Programa Núcleo Afetar em Santos.`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow={region.heroEyebrow}
        title={region.heroTitle}
        italic={region.heroItalic}
        description={region.heroDescription}
      />

      <section className="section-pad">
        <article className="container editorial-article">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/regioes">Regiões atendidas</Link>
            <span aria-hidden="true">/</span>
            <span>{region.shortName}</span>
          </nav>

          <div className="geo-answer-box">
            <span className="eyebrow">RESUMO DIRETO · {region.stateLabel.toUpperCase()}</span>
            <p>{region.directAnswer}</p>
            <div className="geo-meta-strip">
              <span>Modalidade: 100% presencial em Santos</span>
              <span>WhatsApp: {PHONE_DISPLAY}</span>
              <span>Atualizado em {CONTENT_UPDATED_AT.split("-").reverse().join("/")}</span>
            </div>
          </div>

          <h2>Atendimento para famílias de {region.name}</h2>
          {region.localContext.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}

          <h2>Como chegar à Vila São Jorge (Santos) saindo de {region.name}</h2>
          <p>{region.accessSummary}</p>

          <div className="table-scroll">
            <table className="editorial-table">
              <caption>Informações práticas de acesso e agendamento ({region.name} → Santos)</caption>
              <thead>
                <tr>
                  <th>Informação</th>
                  <th>Detalhe oficial</th>
                </tr>
              </thead>
              <tbody>
                {region.logisticsTable.map((row) => (
                  <tr key={row.label}>
                    <th>{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="inline-actions" style={{ marginTop: 24 }}>
            <a
              href={mapsDirUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-dark"
            >
              Traçar rota até Santos no Google Maps ↗
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-outline"
            >
              Confirmar horário pelo WhatsApp ↗
            </a>
          </div>

          <h2>{region.coveredPlacesTitle}</h2>
          <ul className="chip-list">
            {region.coveredPlaces.map((place) => (
              <li key={place}>
                <MapPin size={13} /> {place}
              </li>
            ))}
          </ul>

          <h2>Demandas escolares mais buscadas por famílias de {region.name}</h2>
          <div className="needs-grid">
            {region.commonLongTailNeeds.map((need) => (
              <div className="need-card" key={need.title}>
                <h3>{need.title}</h3>
                <p>{need.detail}</p>
              </div>
            ))}
          </div>

          <h2>Atendimentos presenciais disponíveis em Santos</h2>
          <div className="related-links-grid">
            {highlightedServices.map((service) => (
              <Link
                href={`/servicos/${service.id}`}
                key={service.id}
                className="related-card"
              >
                <span className="eyebrow">ATENDIMENTO {service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="text-link">
                  Conhecer atendimento <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <Link href="/servicos" className="text-link">
              Ver todas as 7 possibilidades de apoio educacional <ArrowUpRight size={16} />
            </Link>
          </p>

          {relatedGuides.length > 0 && (
            <>
              <h2>Guias recomendados para famílias de {region.name}</h2>
              <div className="related-links-grid">
                {relatedGuides.map((guide) => (
                  <Link
                    href={`/conteudos/${guide.slug}`}
                    key={guide.slug}
                    className="related-card"
                  >
                    <span className="eyebrow">{guide.category}</span>
                    <h3>{guide.title}</h3>
                    <p>{guide.directAnswer}</p>
                    <span className="text-link">
                      Ler guia completo <ArrowUpRight size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}

          <h2>Perguntas frequentes de famílias de {region.name}</h2>
          <Faq items={region.faqs} idPrefix={`region-${region.slug}`} />

          <div className="editorial-note-box" style={{ marginTop: 42 }}>
            <p>
              <strong>Escopo educacional e transparência:</strong> {EDUCATIONAL_SCOPE_NOTICE}
            </p>
            <p style={{ marginBottom: 0 }}>
              Conheça a formação e a trajetória das três profissionais que conduzem o{" "}
              {SITE_NAME} na{" "}
              <Link href="/equipe" style={{ textDecoration: "underline", color: "var(--wine)" }}>
                página da equipe
              </Link>
              .
            </p>
          </div>

          <div className="region-cta-box">
            <div>
              <span className="eyebrow">PRIMEIRO PASSO</span>
              <h3>Vamos conversar sobre sua família em {region.name}?</h3>
              <p>
                Envie sua dúvida pelo formulário ou pelo WhatsApp para verificar horários
                disponíveis em nossa sede em Santos (Vila São Jorge).
              </p>
            </div>
            <div className="inline-actions">
              <Link href="/contato" className="button button-dark">
                Enviar mensagem à equipe <ArrowUpRight size={17} />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                WhatsApp {PHONE_DISPLAY} ↗
              </a>
            </div>
          </div>

          <div className="neighbor-links">
            <span className="eyebrow">OUTRAS REGIÕES ATENDIDAS EM SANTOS</span>
            <div className="neighbor-pills">
              {neighbors.map((neighbor) => (
                <Link
                  href={`/regioes/${neighbor.slug}`}
                  key={neighbor.slug}
                  className="neighbor-pill"
                >
                  {neighbor.name} →
                </Link>
              ))}
              <Link href="/regioes" className="neighbor-pill all-pill">
                Ver todas as 12 regiões
              </Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
