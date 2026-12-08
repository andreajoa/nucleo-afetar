import Image from "next/image";
import Link from "next/link";
import { ADDRESS, PHONE_DISPLAY, buildWhatsAppUrl } from "@/lib/data";

export function LocationSection() {
  return (
    <section className="section-pad location-section" id="como-chegar">
      <div className="container">
        <div className="location-grid">
          <figure className="location-photo">
            <Image
              src="/images/sala-nucleo-afetar-santos.webp"
              alt="Sala de atendimento do Programa Núcleo Afetar em Santos, com mesa infantil, materiais educativos e espaço para acolher as famílias"
              width={1199}
              height={1312}
              sizes="(max-width: 800px) 100vw, 45vw"
            />
            <figcaption>Um espaço para aprender, criar vínculos e ser acolhido.</figcaption>
          </figure>
          <div className="location-copy">
            <span className="eyebrow">NOSSO ESPAÇO EM SANTOS · ZONA NOROESTE</span>
            <h2 className="display-title">
              Um lugar para chegar. <em>Um tempo para acolher.</em>
            </h2>
            <p>
              Conheça a sala onde recebemos crianças e famílias para acompanhamento
              neuropsicopedagógico, apoio pedagógico, reforço escolar, educação inclusiva e
              orientação parental.
            </p>
            <address>
              <strong>Programa Núcleo Afetar</strong>
              <br />
              {ADDRESS.street}
              <br />
              {ADDRESS.neighborhood} · {ADDRESS.city} – {ADDRESS.state} · CEP {ADDRESS.postalCode}
              <br />
              WhatsApp:{" "}
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                {PHONE_DISPLAY}
              </a>
            </address>
            <p>
              <strong>Segunda a sexta, das 8h às 18h.</strong> Atendimento 100% presencial mediante
              agendamento. Antes de sair de casa, confirme seu horário com a equipe.
            </p>
            <div className="location-actions">
              <a
                className="button button-dark"
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  ADDRESS.mapsQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Traçar rota no Google Maps ↗
              </a>
              <a
                className="button button-outline"
                href={`https://waze.com/ul?q=${encodeURIComponent(ADDRESS.mapsQuery)}&navigate=yes`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir no Waze ↗
              </a>
            </div>
            <p>
              Nossa sede na divisa com São Vicente e junto à Nova Entrada de Santos recebe famílias
              de Santos, São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém,
              Peruíbe, Litoral Norte, Litoral Sul e de todo o Estado de São Paulo (acesso direto
              pela Anchieta-Imigrantes).
            </p>
            <div className="inline-actions">
              <Link href="/regioes" className="text-link">
                Ver rotas por cidade (Litoral e SP) ↗
              </Link>
              <Link href="/contato" className="text-link">
                Converse com a equipe antes da visita ↗
              </Link>
            </div>
          </div>
        </div>
        <iframe
          className="location-map"
          title="Mapa do endereço do Núcleo Afetar em Vila São Jorge, Santos"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS.mapsQuery)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
