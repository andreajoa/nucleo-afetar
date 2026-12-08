import Link from "next/link";
import { LocationSection } from "@/components/LocationSection";
import { PageHero } from "@/components/PageHero";
import { ContactPanel } from "@/components/ContactPanel";
import { MapPin, Heart, Instagram, Mail } from "@/components/Icons";
import {
  ADDRESS,
  EMAIL,
  INSTAGRAM_NUCLEO,
  OPENING_HOURS_TEXT,
  PHONE_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/data";
import { Faq } from "@/components/Faq";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/schema";

export const metadata = buildPageMetadata({
  title: "Contato e agendamento presencial em Santos — Baixada Santista, Litoral e SP",
  description:
    "Entre em contato com o Programa Núcleo Afetar em Santos (Vila São Jorge) pelo formulário, WhatsApp (13) 99774-2274 ou e-mail para conversar sobre neuropsicopedagogia, reforço escolar, inclusão e orientação parental.",
  path: "/contato",
});

export default function Contato() {
  const schema = {
    "@context": "https://schema.org",
    ...buildBreadcrumbSchema([
      { name: "Início", path: "/" },
      { name: "Contato", path: "/contato" },
    ]),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        eyebrow="VAMOS CONVERSAR"
        title="Você não precisa ter"
        italic="todas as respostas."
        description="Às vezes, o primeiro passo é simplesmente encontrar alguém disposto a escutar. Estamos aqui para acolher sua família."
      />
      <section className="section-pad contact-section">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Caminho da página">
            <Link href="/">Início</Link>
            <span aria-hidden="true">/</span>
            <span>Contato</span>
          </nav>
          <div className="contact-grid">
            <div className="contact-aside">
              <span className="eyebrow">ONDE ESTAMOS</span>
              <h2 className="display-title">
                Perto das famílias. <em>Perto da realidade.</em>
              </h2>
              <p>
                O Programa Núcleo Afetar realiza atendimento 100% presencial em Santos (Vila São
                Jorge), acolhendo famílias de toda a Baixada Santista, do Litoral de São Paulo e do
                Estado de São Paulo mediante agendamento.
              </p>
              <div className="contact-info">
                <MapPin size={23} />
                <div>
                  <strong>Regiões atendidas em Santos</strong>
                  <p>
                    Santos, São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá,
                    Itanhaém, Peruíbe, Litoral Norte, Litoral Sul e Estado de São Paulo.
                  </p>
                  <small>
                    {ADDRESS.full}. {OPENING_HOURS_TEXT}.{" "}
                    <Link href="/regioes" style={{ textDecoration: "underline", color: "var(--wine)" }}>
                      Ver rotas por cidade
                    </Link>
                    .
                  </small>
                </div>
              </div>
              <div className="contact-info">
                <Mail size={23} />
                <div>
                  <strong>WhatsApp e E-mail</strong>
                  <p>
                    <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                      WhatsApp: {PHONE_DISPLAY}
                    </a>
                    <br />
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </p>
                </div>
              </div>
              <div className="contact-info">
                <Instagram size={23} />
                <div>
                  <strong>Instagram</strong>
                  <p>
                    <a href={INSTAGRAM_NUCLEO} target="_blank" rel="noopener noreferrer">
                      @nucleoafetar
                    </a>
                  </p>
                  <small>Acompanhe conteúdos e novidades do programa.</small>
                </div>
              </div>
              <div className="contact-info">
                <Heart size={23} />
                <div>
                  <strong>Nosso compromisso</strong>
                  <p>
                    Escuta respeitosa e orientações dentro da atuação educacional profissional de
                    cada integrante.
                  </p>
                </div>
              </div>
            </div>
            <ContactPanel />
          </div>
        </div>
      </section>
      <LocationSection />
      <section className="section-pad faq-home">
        <div className="container faq-grid">
          <div>
            <span className="eyebrow">ANTES DO PRIMEIRO CONTATO</span>
            <h2 className="display-title">
              Perguntas <em>que podem ajudar.</em>
            </h2>
          </div>
          <Faq count={4} idPrefix="contact-faq" />
        </div>
      </section>
    </>
  );
}
