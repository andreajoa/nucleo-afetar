import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ADDRESS,
  CONTENT_UPDATED_AT,
  EDUCATIONAL_SCOPE_NOTICE,
  PHONE_DISPLAY,
  SITE_NAME,
  buildWhatsAppUrl,
  services,
} from "@/lib/data";
import { baixadaRegions, macroRegions } from "@/lib/regions";
import { getGuidesBySlugs } from "@/lib/guides";
import { buildPageMetadata, buildServiceGraph } from "@/lib/schema";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { ArrowUpRight } from "@/components/Icons";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: `/servicos/${slug}`,
    keywords: [
      `${service.short} Santos`,
      `${service.short} Baixada Santista`,
      `${service.short} São Vicente Praia Grande Guarujá Cubatão`,
      `${service.short} Litoral de São Paulo`,
    ],
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();

  const schema = buildServiceGraph(service);
  const relatedGuides = getGuidesBySlugs(service.relatedGuideSlugs);
  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Gostaria de conversar sobre ${service.title.toLowerCase()} no Programa Núcleo Afetar (presencial em Santos).`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="APOIO EDUCACIONAL · SANTOS, BAIXADA SANTISTA E LITORAL SP"
        title={service.title}
        italic="com escuta e acolhimento."
        description={service.description}
      />

      <section className="section-pad">
        <article className="container editorial-article">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <Link href="/servicos">Atendimentos</Link>
            <span aria-hidden="true">/</span>
            <span>{service.short}</span>
          </nav>

          <div className="geo-answer-box">
            <span className="eyebrow">RESUMO DIRETO</span>
            <p>{service.directAnswer}</p>
            <div className="geo-meta-strip">
              <span>Presencial em Vila São Jorge, Santos – SP</span>
              <span>WhatsApp: {PHONE_DISPLAY}</span>
              <span>Atualizado em {CONTENT_UPDATED_AT.split("-").reverse().join("/")}</span>
            </div>
          </div>

          <h2>Quando procurar {service.short.toLowerCase()}?</h2>
          <p>{service.need}</p>

          <h2>Para quem este apoio é indicado?</h2>
          <ul className="editorial-list">
            {service.whoIsItFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Como construímos o acompanhamento</h2>
          <p>{service.process}</p>

          <div className="table-scroll">
            <table className="editorial-table">
              <caption>Panorama prático — {service.title}</caption>
              <thead>
                <tr>
                  <th>Aspecto</th>
                  <th>Como funciona no {SITE_NAME}</th>
                </tr>
              </thead>
              <tbody>
                {service.comparisonRows.map((row) => (
                  <tr key={row.aspect}>
                    <th>{row.aspect}</th>
                    <td>{row.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Como preparar o primeiro contato</h2>
          <p>{service.homePrep}</p>

          <h2>Onde acontece o atendimento e quem atendemos?</h2>
          <p>
            O {SITE_NAME} recebe famílias de forma <strong>100% presencial</strong> na{" "}
            <strong>{ADDRESS.full}</strong>, de segunda a sexta, das 8h às 18h, mediante
            agendamento. Por estarmos na Zona Noroeste de Santos (divisa com São Vicente e chegada
            direta pela Anchieta-Imigrantes e SP-055), acolhemos famílias de Santos, São Vicente,
            Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém, Peruíbe, Litoral Norte,
            Litoral Sul e de outras regiões do Estado de São Paulo.
          </p>
          <p>
            <Link href="/#como-chegar" className="text-link">
              Veja a sala e trace sua rota até Santos <ArrowUpRight size={15} />
            </Link>
          </p>

          <h2>Limites profissionais e quem acompanha sua família</h2>
          <p>{service.whatItIsNot}</p>
          <p>
            Conheça a formação e a atuação de Margareth Almeida, Karen Cristina Soares da Silva e
            Julia Cerqueira Pedrosa na{" "}
            <Link href="/equipe" style={{ textDecoration: "underline", color: "var(--wine)" }}>
              página da equipe
            </Link>
            . {EDUCATIONAL_SCOPE_NOTICE}
          </p>

          {service.faqs.length > 0 && (
            <>
              <h2>Perguntas frequentes sobre {service.short.toLowerCase()}</h2>
              <Faq items={service.faqs} idPrefix={`service-${service.id}`} />
            </>
          )}

          {relatedGuides.length > 0 && (
            <div className="guide-section">
              <h2>Guias relacionados na nossa Central de Conteúdos</h2>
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
            </div>
          )}

          <div className="region-cta-box">
            <div>
              <span className="eyebrow">AGENDAMENTO EM SANTOS</span>
              <h3>Quer conversar sobre {service.short.toLowerCase()}?</h3>
              <p>
                Tire suas dúvidas com a equipe pelo formulário ou diretamente no WhatsApp antes de
                agendar a visita presencial na Vila São Jorge.
              </p>
            </div>
            <div className="inline-actions">
              <Link href="/contato" className="button button-dark">
                Conversar sobre {service.short.toLowerCase()} <ArrowUpRight size={17} />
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
            <span className="eyebrow">ROTAS E ATENDIMENTO POR REGIÃO</span>
            <div className="neighbor-pills">
              {baixadaRegions.map((region) => (
                <Link
                  href={`/regioes/${region.slug}`}
                  key={region.slug}
                  className="neighbor-pill"
                >
                  {region.name}
                </Link>
              ))}
              {macroRegions.map((region) => (
                <Link
                  href={`/regioes/${region.slug}`}
                  key={region.slug}
                  className="neighbor-pill all-pill"
                >
                  {region.shortName}
                </Link>
              ))}
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
