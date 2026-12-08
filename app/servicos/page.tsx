import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ServiceIcon, ArrowUpRight } from "@/components/Icons";
import { EDUCATIONAL_SCOPE_NOTICE, services } from "@/lib/data";
import { buildCollectionGraph, buildPageMetadata } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Atendimentos e apoio à aprendizagem em Santos, Baixada Santista e Litoral de SP",
  description:
    "Neuropsicopedagogia, orientação parental, acompanhamento pedagógico, reforço escolar, intervenções individualizadas, educação inclusiva e parceria família–escola presencialmente em Santos (SP).",
  path: "/servicos",
  keywords: [
    "atendimento neuropsicopedagógico Santos",
    "orientação parental Baixada Santista",
    "reforço escolar alfabetização Litoral SP",
    "educação inclusiva autismo TDAH Santos SP",
  ],
});

export default function Servicos() {
  const schema = buildCollectionGraph({
    path: "/servicos",
    name: "Atendimentos do Programa Núcleo Afetar",
    description:
      "Sete modalidades de apoio educacional presencial em Santos para famílias da Baixada Santista, Litoral e Estado de São Paulo.",
    breadcrumbName: "Atendimentos",
    items: services.map((item) => ({
      name: item.title,
      path: `/servicos/${item.id}`,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="NOSSAS POSSIBILIDADES DE APOIO · PRESENCIAL EM SANTOS"
        title="Cada necessidade merece"
        italic="um olhar atento."
        description="Propostas de apoio à aprendizagem e às famílias, com cuidado individualizado, responsabilidade profissional e respeito ao jeito de cada criança aprender — acolhendo famílias da Baixada Santista, Litoral e Estado de São Paulo."
      />
      <section className="section-pad">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span>Atendimentos</span>
          </nav>

          <div className="service-detail-list">
            {services.map((item) => (
              <article id={item.id} className="service-detail" key={item.id} data-reveal>
                <div className="service-detail-aside">
                  <span>{item.number} / 07</span>
                  <span className="service-detail-icon">
                    <ServiceIcon name={item.icon} />
                  </span>
                </div>
                <div>
                  <h2>{item.title}</h2>
                  <p className="detail-lead">{item.description}</p>
                  <p>{item.detail}</p>
                  <div className="inline-actions" style={{ marginTop: 18 }}>
                    <Link href={`/servicos/${item.id}`} className="text-link">
                      Conheça {item.short.toLowerCase()} em detalhes <ArrowUpRight size={16} />
                    </Link>
                    <Link href="/contato" className="text-link">
                      Conversar sobre este atendimento <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="notice-band">
        <div className="container">
          <span className="eyebrow">IMPORTANTE SABER</span>
          <h2>Acompanhamento educacional com responsabilidade.</h2>
          <p>{EDUCATIONAL_SCOPE_NOTICE}</p>
        </div>
      </section>
    </>
  );
}
