import Link from "next/link";
import { faqs } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { ArrowUpRight } from "@/components/Icons";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Perguntas frequentes sobre o Programa Núcleo Afetar (Santos, Litoral e SP)",
  description:
    "Tire dúvidas sobre o Núcleo Afetar: cidades atendidas na Baixada Santista, Litoral e Estado de SP, atendimento presencial em Santos, laudo médico, contribuições sociais e formação da equipe.",
  path: "/perguntas-frequentes",
});

export default function Perguntas() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      buildFaqSchema(faqs),
      buildBreadcrumbSchema([
        { name: "Início", path: "/" },
        { name: "Perguntas frequentes", path: "/perguntas-frequentes" },
      ]),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="RESPONDENDO ÀS SUAS DÚVIDAS"
        title="Toda pergunta"
        italic="tem lugar aqui."
        description="Respostas diretas sobre nossa sede presencial em Santos, cidades atendidas no Litoral e Estado de São Paulo, laudos, modalidades de apoio e como dar o primeiro passo."
      />
      <section className="section-pad">
        <div className="container faq-full">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span>Perguntas frequentes</span>
          </nav>
          <Faq idPrefix="all-faq" />
          <div className="faq-contact">
            <h2>Não encontrou o que precisava?</h2>
            <p>
              Converse com a equipe ou explore nossa Central de Conteúdos com guias detalhados sobre
              aprendizagem, inclusão e direitos escolares em São Paulo.
            </p>
            <div className="inline-actions" style={{ marginTop: 18 }}>
              <Link href="/contato" className="button button-dark">
                Fale com a equipe <ArrowUpRight size={17} />
              </Link>
              <Link href="/conteudos" className="button button-outline">
                Explorar guias e conteúdos <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
