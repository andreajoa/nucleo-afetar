import Link from "next/link";
import { Brand } from "./Brand";
import { ArrowUpRight, Instagram, MapPin } from "./Icons";
import {
  ADDRESS,
  EMAIL,
  INSTAGRAM_NUCLEO,
  PHONE_DISPLAY,
  SITE_NAME,
  SITE_TAGLINE,
  buildWhatsAppUrl,
} from "@/lib/data";

const FOOTER_REGIONS = [
  { slug: "santos", label: "Santos (Sede)" },
  { slug: "sao-vicente", label: "São Vicente" },
  { slug: "praia-grande", label: "Praia Grande" },
  { slug: "guaruja", label: "Guarujá" },
  { slug: "cubatao", label: "Cubatão" },
  { slug: "bertioga", label: "Bertioga" },
  { slug: "mongagua", label: "Mongaguá" },
  { slug: "itanhaem", label: "Itanhaém" },
  { slug: "peruibe", label: "Peruíbe" },
  { slug: "litoral-norte-sp", label: "Litoral Norte de SP" },
  { slug: "litoral-sul-sp", label: "Litoral Sul de SP" },
  { slug: "estado-de-sao-paulo", label: "Estado de São Paulo" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-intro">
            <span className="eyebrow light">UM CONVITE AO ACOLHIMENTO</span>
            <h2>
              Todo caminho começa <em>com um encontro.</em>
            </h2>
            <Link className="button button-cream" href="/contato">
              Fale com a nossa equipe <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="footer-note">
            <p>
              O conhecimento nos orienta.
              <br />O afeto nos aproxima.
            </p>
            <div className="footer-location">
              <MapPin size={17} /> {ADDRESS.street} · {ADDRESS.neighborhood} · {ADDRESS.city} –{" "}
              {ADDRESS.state}
            </div>
            <div className="footer-location">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp: {PHONE_DISPLAY}
              </a>
            </div>
            <div className="footer-location">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            <Brand inverse />
            <p className="small-muted">
              Apoio neuropsicopedagógico, acompanhamento escolar, educação inclusiva e orientação
              parental presencial em Santos (SP) para toda a Baixada Santista, Litoral e Estado de
              São Paulo.
            </p>
          </div>

          <div className="footer-links">
            <span>EXPLORE</span>
            <Link href="/sobre">O programa</Link>
            <Link href="/servicos">Atendimentos</Link>
            <Link href="/regioes">Regiões atendidas</Link>
            <Link href="/conteudos">Conteúdos e guias</Link>
            <Link href="/equipe">Equipe</Link>
            <Link href="/perguntas-frequentes">Dúvidas frequentes</Link>
          </div>

          <div className="footer-links">
            <span>REGIÕES (LITORAL E SP)</span>
            <div className="footer-regions-grid">
              {FOOTER_REGIONS.map((region) => (
                <Link key={region.slug} href={`/regioes/${region.slug}`}>
                  {region.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-links">
            <span>INFORMAÇÕES</span>
            <Link href="/contato">Contato</Link>
            <Link href="/privacidade">Privacidade</Link>
            <Link href="/termos-de-uso">Termos de uso</Link>
            <Link href="/cookies">Cookies</Link>
            <Link href="/acessibilidade">Acessibilidade</Link>
            <a href={INSTAGRAM_NUCLEO} target="_blank" rel="noopener noreferrer">
              Instagram @nucleoafetar <Instagram size={14} />
            </a>
          </div>
        </div>

        <div className="footer-legal">
          <span>
            © {new Date().getFullYear()} {SITE_NAME}. Todos os direitos reservados.
          </span>
          <span>{SITE_TAGLINE}</span>
        </div>
      </div>
    </footer>
  );
}
