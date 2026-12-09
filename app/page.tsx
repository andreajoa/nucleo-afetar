import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "@/components/Icons";
import { LocationSection } from "@/components/LocationSection";
import { ServiceCard } from "@/components/ServiceCard";
import { Faq } from "@/components/Faq";
import { HeroCarousel } from "@/components/HeroCarousel";
import { ScrollAssembly } from "@/components/ScrollAssembly";
import { ReflectionBand } from "@/components/ReflectionBand";
import { AsteriskMark } from "@/components/AsteriskMark";
import { faqs, services, team } from "@/lib/data";
import { baixadaRegions, macroRegions } from "@/lib/regions";
import { getGuidesBySlugs, guides } from "@/lib/guides";
import { buildFaqSchema, buildPageMetadata } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Programa Núcleo Afetar | Neuropsicopedagogia em Santos, Baixada Santista, Litoral e SP",
  description:
    "Neuropsicopedagogia, reforço escolar, educação inclusiva e orientação parental presencial em Santos (Vila São Jorge), acolhendo famílias de São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém, Peruíbe, todo o Litoral e Estado de São Paulo.",
  path: "/",
  absoluteTitle: true,
});

const FEATURED_GUIDE_SLUGS = [
  "diferenca-entre-psicopedagogo-e-neuropsicopedagogo",
  "crianca-nao-aprende-a-ler-aos-7-anos-o-que-fazer",
  "direitos-crianca-autista-escola-sp-pei-aee-profissional-apoio",
  "como-tirar-ciptea-carteira-do-autista-sao-paulo",
  "crianca-troca-letras-p-b-f-v-d-t-escrita-espelhada",
  "atendimento-autismo-tdah-sus-santos-estado-sao-paulo",
];

export default function Home() {
  const featuredGuides = getGuidesBySlugs(FEATURED_GUIDE_SLUGS);
  const homeFaqSchema = {
    "@context": "https://schema.org",
    ...buildFaqSchema(faqs.slice(0, 5)),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HeroCarousel />
      <section className="ticker" aria-label="Nossos valores">
        <div className="ticker-inner">
          ESCUTA ATENTA{" "}
          <span aria-hidden="true">
            <AsteriskMark />
          </span>{" "}
          CONHECIMENTO{" "}
          <span aria-hidden="true">
            <AsteriskMark />
          </span>{" "}
          RESPEITO ÀS DIFERENÇAS{" "}
          <span aria-hidden="true">
            <AsteriskMark />
          </span>{" "}
          OPORTUNIDADES REAIS{" "}
          <span aria-hidden="true">
            <AsteriskMark />
          </span>{" "}
          ESCUTA ATENTA{" "}
          <span aria-hidden="true">
            <AsteriskMark />
          </span>{" "}
          CONHECIMENTO{" "}
          <span aria-hidden="true">
            <AsteriskMark />
          </span>
        </div>
      </section>

      <section className="section-pad why-section">
        <div className="container why-grid">
          <div>
            <span className="eyebrow">NOSSO PONTO DE PARTIDA</span>
            <h2 className="display-title" data-reveal>
              Antes de qualquer atividade, <em>existe uma criança para conhecer.</em>
            </h2>
          </div>
          <div className="why-right" data-reveal>
            <p>
              Cada criança chega com uma história, um jeito de se comunicar, suas conquistas e seus
              desafios. Nosso primeiro compromisso é compreender quem ela é, antes de pensar em como
              ajudá-la — acolhendo famílias de Santos, toda a Baixada Santista, Litoral e Estado de
              São Paulo.
            </p>
            <Link href="/sobre" className="text-link">
              Conheça nossa proposta <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <ScrollAssembly />

      <section className="section-pad services-section" id="atendimentos">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">COMO PODEMOS CAMINHAR JUNTOS</span>
              <h2 className="display-title">
                Apoio que começa <em>pela compreensão.</em>
              </h2>
            </div>
            <Link href="/servicos" className="link-arrow desktop-only">
              Todos os atendimentos <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="services-grid">
            {services.slice(0, 6).map((item) => (
              <ServiceCard item={item} key={item.id} />
            ))}
          </div>
          <div className="section-foot">
            <Link href="/servicos" className="button button-outline">
              Ver todas as possibilidades de apoio <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <ReflectionBand />

      <section className="section-pad approach-section">
        <div className="container approach-grid">
          <div className="approach-photo" data-reveal>
            <Image
              src="/images/margareth-almeida.webp"
              fill
              sizes="(max-width: 800px) 100vw, 40vw"
              alt="Margareth Almeida sorrindo em um ambiente de aprendizagem"
            />
            <div className="approach-image-note">
              Um encontro de escuta.
              <br />
              <em>Um caminho possível.</em>
            </div>
          </div>
          <div className="approach-text">
            <span className="eyebrow">NOSSA FORMA DE ACOLHER</span>
            <h2 className="display-title">
              Não acreditamos em <em>fórmulas prontas.</em>
            </h2>
            <div className="steps">
              <div className="step" data-reveal>
                <span>01</span>
                <div>
                  <h3>Acolher</h3>
                  <p>
                    Ouvimos a família, conhecemos a criança e compreendemos sua história sem
                    julgamentos.
                  </p>
                </div>
              </div>
              <div className="step" data-reveal>
                <span>02</span>
                <div>
                  <h3>Compreender</h3>
                  <p>
                    Observamos habilidades, necessidades e barreiras para planejar com
                    responsabilidade.
                  </p>
                </div>
              </div>
              <div className="step" data-reveal>
                <span>03</span>
                <div>
                  <h3>Construir caminhos</h3>
                  <p>
                    Desenvolvemos estratégias individualizadas, valorizando cada conquista e o
                    diálogo com a família.
                  </p>
                </div>
              </div>
            </div>
            <Link href="/sobre" className="text-link">
              A filosofia do Núcleo <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="manifesto-section">
        <div className="container manifesto-wrap">
          <span className="eyebrow light">NOSSO PROPÓSITO SOCIAL</span>
          <div className="manifesto-decoration" aria-hidden="true">
            <AsteriskMark />
          </div>
          <blockquote data-reveal>
            Às vezes, o que falta não é vontade de aprender.{" "}
            <em>É a oportunidade de encontrar apoio.</em>
          </blockquote>
          <div className="manifesto-bottom">
            <p>
              Nosso compromisso é ampliar o acesso ao acompanhamento educacional e à orientação
              familiar com respeito, conhecimento e afeto.
            </p>
            <Link href="/sobre" className="button button-cream">
              Por que existimos <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad team-section">
        <div className="container team-grid">
          <div className="team-image" data-reveal>
            <Image
              src="/images/equipe-nucleo-afetar.webp"
              alt="Equipe fundadora do Programa Núcleo Afetar"
              fill
              sizes="(max-width: 850px) 100vw, 46vw"
            />
            <span className="image-stamp">
              UM PROPÓSITO
              <br />
              EM COMUM ↗
            </span>
          </div>
          <div className="team-copy">
            <span className="eyebrow">QUEM ESTÁ POR TRÁS DO NÚCLEO</span>
            <h2 className="display-title">
              Três trajetórias. <em>Uma mesma vontade de transformar.</em>
            </h2>
            <p>
              Nos encontramos na educação pública, compartilhando experiências e a certeza de que o
              conhecimento deve chegar a mais famílias.
            </p>
            <div className="team-mini-list">
              {team.map((p, i) => (
                <div key={p.name}>
                  <span>0{i + 1}</span>
                  <strong>{p.name}</strong>
                  <span className="team-mini-role">{p.role}</span>
                </div>
              ))}
            </div>
            <Link href="/equipe" className="button button-dark">
              Conheça nossa equipe <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad home-regions-section" id="regioes">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">BAIXADA SANTISTA · LITORAL · ESTADO DE SÃO PAULO</span>
              <h2 className="display-title">
                Sede presencial em Santos, <em>portas abertas para todo o Litoral e SP.</em>
              </h2>
            </div>
            <Link href="/regioes" className="link-arrow desktop-only">
              Ver rotas por cidade <ArrowUpRight size={18} />
            </Link>
          </div>
          <p className="home-regions-lead">
            Nossa sala na Vila São Jorge (Zona Noroeste de Santos, divisa com São Vicente e chegada
            direta pela Anchieta-Imigrantes e SP-055) acolhe presencialmente famílias das 9 cidades
            da Baixada Santista, do Litoral Norte, do Litoral Sul e do restante do Estado de São
            Paulo mediante agendamento.
          </p>
          <div className="neighbor-pills">
            {baixadaRegions.map((region) => (
              <Link
                href={`/regioes/${region.slug}`}
                key={region.slug}
                className="neighbor-pill"
              >
                <MapPin size={13} /> {region.name}
              </Link>
            ))}
            {macroRegions.map((region) => (
              <Link
                href={`/regioes/${region.slug}`}
                key={region.slug}
                className="neighbor-pill all-pill"
              >
                {region.shortName} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LocationSection />

      <section className="section-pad home-guides-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">CENTRAL DE CONTEÚDOS E GUIAS</span>
              <h2 className="display-title">
                Informação confiável para <em>apoiar sua família.</em>
              </h2>
            </div>
            <Link href="/conteudos" className="link-arrow desktop-only">
              Ver todos os {guides.length} guias <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="content-grid">
            {featuredGuides.map((guide, index) => (
              <Link
                href={`/conteudos/${guide.slug}`}
                key={guide.slug}
                className="article-card"
              >
                <span className="article-index">
                  0{index + 1} · {guide.readingMinutes} min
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
          <div className="section-foot">
            <Link href="/conteudos" className="button button-outline">
              Explorar todos os guias sobre aprendizagem e direitos em SP <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad faq-home">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">PERGUNTAS FREQUENTES</span>
            <h2 className="display-title">
              Dúvidas também merecem <em>acolhimento.</em>
            </h2>
            <p>Reunimos respostas diretas para ajudar sua família a dar o primeiro passo.</p>
            <Link className="text-link" href="/perguntas-frequentes">
              Ver todas as {faqs.length} respostas <ArrowUpRight size={17} />
            </Link>
          </div>
          <Faq count={5} idPrefix="home-faq" />
        </div>
      </section>

      <section className="final-cta section-pad">
        <div className="container final-cta-inner">
          <div>
            <span className="eyebrow">SANTOS · BAIXADA SANTISTA · LITORAL E ESTADO DE SP</span>
            <h2>
              Vamos descobrir juntos <em>o próximo passo?</em>
            </h2>
            <p>
              Estamos aqui para ouvir sua família e conversar sobre possibilidades de apoio
              presencial à aprendizagem em nossa sede em Santos.
            </p>
            <div className="region-row">
              <MapPin size={17} /> Santos · São Vicente · Praia Grande · Guarujá · Cubatão ·
              Bertioga · Mongaguá · Itanhaém · Peruíbe · Litoral e SP
            </div>
          </div>
          <Link href="/contato" className="button button-dark">
            Iniciar uma conversa <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
