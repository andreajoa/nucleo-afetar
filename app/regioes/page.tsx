import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { LocationSection } from "@/components/LocationSection";
import { ArrowUpRight, MapPin } from "@/components/Icons";
import {
  ADDRESS,
  CONTENT_UPDATED_AT,
  EDUCATIONAL_SCOPE_NOTICE,
  OPENING_HOURS_TEXT,
  PHONE_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/data";
import { baixadaRegions, macroRegions, regionPages } from "@/lib/regions";
import { buildCollectionGraph, buildPageMetadata } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Regiões atendidas — Baixada Santista, Litoral e Estado de São Paulo",
  description:
    "Atendimento presencial em Santos (Vila São Jorge) acolhendo famílias de Santos, São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém, Peruíbe, Litoral Norte, Litoral Sul e Estado de SP.",
  path: "/regioes",
  keywords: [
    "neuropsicopedagogia Baixada Santista",
    "neuropsicopedagoga Litoral de São Paulo",
    "reforço escolar Santos São Vicente Praia Grande Guarujá",
    "apoio escolar Cubatão Bertioga Mongaguá Itanhaém Peruíbe",
    "educação inclusiva Estado de São Paulo",
  ],
});

export default function RegioesPage() {
  const schema = buildCollectionGraph({
    path: "/regioes",
    name: "Regiões atendidas pelo Programa Núcleo Afetar",
    description:
      "Mapa de cidades da Baixada Santista, Litoral Norte, Litoral Sul e Estado de São Paulo atendidas presencialmente em nossa sede em Santos (SP).",
    breadcrumbName: "Regiões atendidas",
    items: regionPages.map((region) => ({
      name: `${region.name} — Neuropsicopedagogia e apoio escolar`,
      path: `/regioes/${region.slug}`,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="BAIXADA SANTISTA · LITORAL · ESTADO DE SÃO PAULO"
        title="Onde acolhemos famílias."
        italic="Sede presencial em Santos."
        description="Nossa sala na Vila São Jorge (Zona Noroeste de Santos) recebe famílias de todas as 9 cidades da Baixada Santista, do Litoral Norte, do Litoral Sul e de outras regiões do Estado de São Paulo mediante agendamento."
      />

      <section className="section-pad">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span>Regiões atendidas</span>
          </nav>

          <div className="geo-answer-box">
            <span className="eyebrow">RESUMO DIRETO · COBERTURA REGIONAL</span>
            <p>
              O <strong>Programa Núcleo Afetar</strong> realiza atendimento{" "}
              <strong>100% presencial</strong> na{" "}
              <strong>{ADDRESS.full}</strong>, na entrada de Santos pela Zona Noroeste
              (divisa com São Vicente e acesso rápido pela Via Anchieta, Rodovia dos
              Imigrantes e SP-055). Recebemos famílias das{" "}
              <strong>9 cidades da Baixada Santista</strong>, do{" "}
              <strong>Litoral Norte</strong>, do <strong>Litoral Sul</strong> e do{" "}
              <strong>Estado de São Paulo</strong>, {OPENING_HOURS_TEXT.toLowerCase()}.
            </p>
            <div className="geo-meta-strip">
              <span>WhatsApp: {PHONE_DISPLAY}</span>
              <span>Sede única: Vila São Jorge, Santos – SP</span>
              <span>Atualizado em {CONTENT_UPDATED_AT.split("-").reverse().join("/")}</span>
            </div>
          </div>

          <div className="section-head" style={{ marginTop: 64 }}>
            <div>
              <span className="eyebrow">AS 9 CIDADES DA BAIXADA SANTISTA</span>
              <h2 className="display-title">
                Acesso prático a partir de <em>toda a Baixada.</em>
              </h2>
            </div>
          </div>

          <div className="region-cards-grid">
            {baixadaRegions.map((region) => (
              <Link
                href={`/regioes/${region.slug}`}
                key={region.slug}
                className="region-card"
              >
                <div className="region-card-top">
                  <span className="eyebrow">{region.groupLabel}</span>
                  <MapPin size={17} />
                </div>
                <h3>{region.name}</h3>
                <p>{region.accessSummary}</p>
                <span className="text-link">
                  Ver rotas e atendimentos <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pale-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">TODO O LITORAL E ESTADO DE SÃO PAULO</span>
              <h2 className="display-title">
                Litoral Norte, Litoral Sul e <em>Estado de SP.</em>
              </h2>
            </div>
          </div>

          <div className="region-cards-grid macro-grid">
            {macroRegions.map((region) => (
              <Link
                href={`/regioes/${region.slug}`}
                key={region.slug}
                className="region-card"
              >
                <div className="region-card-top">
                  <span className="eyebrow">{region.groupLabel}</span>
                  <MapPin size={17} />
                </div>
                <h3>{region.name}</h3>
                <p>{region.heroDescription}</p>
                <span className="text-link">
                  Ver guia regional <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>

          <div className="editorial-note-box" style={{ marginTop: 48 }}>
            <p>
              <strong>Transparência sobre modalidade:</strong> {EDUCATIONAL_SCOPE_NOTICE}{" "}
              Não mantemos filiais em outras cidades nem realizamos atendimento online; todas as
              consultas educacionais são agendadas presencialmente em nossa sala em Santos.
            </p>
            <div className="inline-actions">
              <Link href="/contato" className="button button-dark">
                Agendar primeira conversa <ArrowUpRight size={17} />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-outline"
              >
                Falar no WhatsApp ({PHONE_DISPLAY}) ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <LocationSection />
    </>
  );
}
