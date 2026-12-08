import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { ArrowUpRight } from "@/components/Icons";
import { ADDRESS, SITE_NAME } from "@/lib/data";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Nossa história e propósito social — Baixada Santista e Estado de SP",
  description:
    "Conheça a história do Programa Núcleo Afetar, uma iniciativa social nascida da educação pública em Santos (SP) e do compromisso com a aprendizagem inclusiva na Baixada Santista e Litoral Paulista.",
  path: "/sobre",
});

export default function Sobre() {
  const schema = {
    "@context": "https://schema.org",
    ...buildBreadcrumbSchema([
      { name: "Início", path: "/" },
      { name: "O programa", path: "/sobre" },
    ]),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="SOBRE O PROGRAMA"
        title="O afeto nos aproxima."
        italic="O conhecimento nos orienta."
        description="Uma iniciativa construída por três profissionais da educação que acreditam no direito de cada criança de encontrar oportunidades reais para aprender."
      />
      <section className="section-pad">
        <div className="container story-grid">
          <div className="story-image" data-reveal>
            <Image
              src="/images/equipe-nucleo-afetar.webp"
              alt="As três profissionais do Núcleo Afetar reunidas"
              fill
              sizes="(max-width: 850px) 100vw, 45vw"
            />
          </div>
          <div className="story-text">
            <span className="eyebrow">COMO TUDO COMEÇOU</span>
            <h2 className="display-title">
              Nossa história começa <em>na educação pública.</em>
            </h2>
            <p>
              Somos três profissionais que se encontraram na escola, compartilhando desafios,
              descobertas e conquistas no trabalho com crianças com deficiência, autistas, com TDAH
              e com diferentes necessidades de aprendizagem.
            </p>
            <p>
              Foi nessa convivência que aprendemos que o conhecimento técnico é fundamental, mas
              conhecer cada criança, respeitar seu tempo e construir confiança também faz diferença.
            </p>
            <p>
              Conhecemos famílias que procuravam ajuda e não encontravam, responsáveis que
              desejavam apoiar seus filhos, mas não tinham acesso a orientação. E uma pergunta
              passou a nos acompanhar: por que não unir nossa experiência para alcançar essas
              famílias?
            </p>
            <p>
              Assim nasceu o {SITE_NAME}, como um projeto coletivo sediado em Santos ({ADDRESS.full}
              ), acolhendo presencialmente famílias de toda a Baixada Santista, do Litoral e do
              Estado de São Paulo — não como uma proposta de atendimento comercial convencional.
            </p>
          </div>
        </div>
      </section>
      <section className="section-pad pale-section">
        <div className="container about-values">
          <div>
            <span className="eyebrow">O QUE NOS MOVE</span>
            <h2 className="display-title">
              Aprender não deveria depender <em>da oportunidade de pagar.</em>
            </h2>
          </div>
          <div>
            <p>
              Queremos ampliar o acesso ao conhecimento, ao acompanhamento neuropsicopedagógico, ao
              apoio pedagógico e à orientação familiar.
            </p>
            <p>
              O programa tem propósito social e poderá contar com contribuições acessíveis para
              apoiar a manutenção das atividades, conforme suas condições de funcionamento. A
              proposta de cada família será conversada diretamente com a equipe.
            </p>
            <p>
              Não trabalhamos com promessas de resultados nem com modelos padronizados. Trabalhamos
              com observação, planejamento, acolhimento e compromisso profissional.
            </p>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container values-grid">
          <article>
            <span className="value-number">01</span>
            <h3>Missão</h3>
            <p>
              Ampliar o acesso ao apoio à aprendizagem e à orientação familiar, para que mais
              crianças tenham oportunidades de se desenvolver.
            </p>
          </article>
          <article>
            <span className="value-number">02</span>
            <h3>Visão</h3>
            <p>
              Contribuir para uma comunidade em que as diferenças sejam respeitadas e o direito à
              aprendizagem se torne mais acessível.
            </p>
          </article>
          <article>
            <span className="value-number">03</span>
            <h3>Compromisso</h3>
            <p>
              Unir conhecimento, experiência e sensibilidade em práticas individualizadas,
              responsáveis e acolhedoras.
            </p>
          </article>
        </div>
      </section>
      <section className="quote-about">
        <div className="container">
          <p>“Toda criança merece uma oportunidade. Toda família merece acolhimento.”</p>
          <Link href="/contato" className="button button-cream">
            Converse com a nossa equipe <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
