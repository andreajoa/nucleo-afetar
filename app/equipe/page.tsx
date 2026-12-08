import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { team, INSTAGRAM } from "@/lib/data";
import { ArrowUpRight } from "@/components/Icons";
import { buildPageMetadata, buildTeamGraph } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Nossa equipe — Pedagoga, Neuropsicopedagoga e Educação Inclusiva em Santos",
  description:
    "Conheça Margareth Almeida, Karen Cristina Soares da Silva e Julia Cerqueira Pedrosa, fundadoras do Programa Núcleo Afetar em Santos (SP): formação, credenciais e experiência na rede pública.",
  path: "/equipe",
});

export default function Equipe() {
  const schema = buildTeamGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="CONHEÇA QUEM FAZ PARTE"
        title="Três profissionais."
        italic="Um propósito compartilhado."
        description="Trajetórias que se encontraram na educação pública e hoje se unem para ampliar o acesso ao acolhimento e à aprendizagem na Baixada Santista, Litoral e Estado de São Paulo."
      />
      <section className="section-pad">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span>Nossa equipe</span>
          </nav>
          <div className="team-page-visual">
            <Image
              src="/images/equipe-nucleo-afetar.webp"
              fill
              alt="As três integrantes do Núcleo Afetar na entrada do espaço"
              sizes="(max-width:850px) 100vw, 85vw"
            />
          </div>
        </div>
      </section>
      <section className="section-pad team-bios">
        <div className="container">
          {team.map((person, i) => (
            <article className="person-bio" id={person.id} key={person.id}>
              <div className="bio-portrait">
                <Image
                  src={person.portrait}
                  alt={`Retrato individual de ${person.name}`}
                  width={710}
                  height={870}
                  sizes="(max-width: 570px) 78vw, (max-width: 850px) 220px, 260px"
                />
              </div>
              <div>
                <h2>{person.name}</h2>
                <p className="person-role">{person.role}</p>
                <span className="person-tags">{person.tags}</span>
                <ul className="person-credentials" aria-label={`Formação de ${person.name}`}>
                  {person.credentials.map((credential) => (
                    <li key={credential}>{credential}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p>{person.bio}</p>
                {i === 0 && (
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link"
                  >
                    Conteúdos da Margareth no Instagram <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="quote-about">
        <div className="container">
          <p>“Antes de olhar para a dificuldade, escolhemos enxergar as possibilidades.”</p>
          <Link href="/contato" className="button button-cream">
            Vamos conversar <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
