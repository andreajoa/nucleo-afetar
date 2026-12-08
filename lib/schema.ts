import type { Metadata } from "next";
import {
  ADDRESS,
  ALL_SERVED_CITIES,
  CONTENT_UPDATED_AT,
  EDUCATIONAL_SCOPE_NOTICE,
  EMAIL,
  INSTAGRAM,
  INSTAGRAM_NUCLEO,
  PHONE_E164,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_TAGLINE,
  SITE_URL,
  services,
  team,
  type ServiceItem,
} from "./data";
import type { RegionPageData } from "./regions";
import type { GuideArticle } from "./guides";

export const ORG_ID = `${SITE_URL}/#organizacao`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const personId = (id: string) => `${SITE_URL}/equipe#${id}`;

const DEFAULT_OG_IMAGE = {
  url: "/images/equipe-nucleo-afetar.webp",
  width: 1122,
  height: 1402,
  alt: "Equipe do Programa Núcleo Afetar em Santos (SP)",
};

export function buildPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  absoluteTitle?: boolean;
}): Metadata {
  const url = input.path === "/" ? SITE_URL : `${SITE_URL}${input.path}`;
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: {
      canonical: input.path,
    },
    openGraph: {
      type: input.type || "website",
      locale: "pt_BR",
      url,
      siteName: SITE_NAME,
      title: input.title,
      description: input.description,
      images: [DEFAULT_OG_IMAGE],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime || input.publishedTime,
            authors: input.authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqSchema(items: readonly { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

const DOMAIN_TOPICS = [
  { "@type": "Thing", name: "Neuropsicopedagogia", sameAs: "https://pt.wikipedia.org/wiki/Psicopedagogia" },
  { "@type": "Thing", name: "Educação inclusiva", sameAs: "https://pt.wikipedia.org/wiki/Educa%C3%A7%C3%A3o_inclusiva" },
  { "@type": "Thing", name: "Transtorno do Espectro Autista (TEA)", sameAs: "https://pt.wikipedia.org/wiki/Transtorno_do_espectro_autista" },
  { "@type": "Thing", name: "TDAH", sameAs: "https://pt.wikipedia.org/wiki/Transtorno_do_d%C3%A9ficit_de_aten%C3%A7%C3%A3o_com_hiperatividade" },
  { "@type": "Thing", name: "Dislexia", sameAs: "https://pt.wikipedia.org/wiki/Dislexia" },
  { "@type": "Thing", name: "Discalculia", sameAs: "https://pt.wikipedia.org/wiki/Discalculia" },
  { "@type": "Thing", name: "Alfabetização", sameAs: "https://pt.wikipedia.org/wiki/Alfabetiza%C3%A7%C3%A3o" },
  { "@type": "Thing", name: "Orientação parental" },
  { "@type": "Thing", name: "Acompanhamento pedagógico" },
  { "@type": "Thing", name: "Reforço escolar" },
  { "@type": "Thing", name: "Plano Educacional Individualizado (PEI)" },
  { "@type": "Thing", name: "Atendimento Educacional Especializado (AEE)" },
];

const AREA_SERVED_GRAPH = [
  ...ALL_SERVED_CITIES.map((name) => ({
    "@type": "City",
    name,
    containedInPlace: { "@type": "State", name: "São Paulo" },
  })),
  { "@type": "AdministrativeArea", name: "Baixada Santista" },
  { "@type": "AdministrativeArea", name: "Litoral de São Paulo" },
  { "@type": "AdministrativeArea", name: "Litoral Norte de São Paulo" },
  { "@type": "AdministrativeArea", name: "Litoral Sul de São Paulo" },
  { "@type": "AdministrativeArea", name: "Grande São Paulo" },
  { "@type": "State", name: "São Paulo", sameAs: "https://pt.wikipedia.org/wiki/S%C3%A3o_Paulo_(estado)" },
];

export function buildGlobalGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness", "ProfessionalService"],
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: [SITE_SHORT_NAME, "Núcleo Afetar Santos"],
        url: SITE_URL,
        slogan: SITE_TAGLINE,
        logo: `${SITE_URL}/apple-icon.png`,
        image: [
          `${SITE_URL}/images/sala-nucleo-afetar-santos.webp`,
          `${SITE_URL}/images/equipe-nucleo-afetar.webp`,
        ],
        telephone: PHONE_E164,
        email: EMAIL,
        description:
          "Apoio neuropsicopedagógico, acompanhamento pedagógico, reforço escolar, educação inclusiva e orientação parental com propósito social. Atendimento 100% presencial na Vila São Jorge, Santos (SP), acolhendo famílias de toda a Baixada Santista, Litoral e Estado de São Paulo mediante agendamento.",
        disambiguatingDescription: EDUCATIONAL_SCOPE_NOTICE,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${ADDRESS.street} — ${ADDRESS.neighborhood}`,
          addressLocality: ADDRESS.city,
          addressRegion: ADDRESS.state,
          postalCode: ADDRESS.postalCode,
          addressCountry: ADDRESS.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: ADDRESS.latitude,
          longitude: ADDRESS.longitude,
        },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS.mapsQuery)}`,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "18:00",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: PHONE_E164,
            email: EMAIL,
            availableLanguage: ["Portuguese"],
            areaServed: "BR-SP",
          },
        ],
        areaServed: AREA_SERVED_GRAPH,
        knowsAbout: DOMAIN_TOPICS,
        founder: team.map((member) => ({ "@id": personId(member.id) })),
        employee: team.map((member) => ({ "@id": personId(member.id) })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Atendimentos educacionais presenciais em Santos (SP)",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${SITE_URL}/servicos/${service.id}#servico`,
              name: service.title,
              url: `${SITE_URL}/servicos/${service.id}`,
              description: service.description,
            },
          })),
        },
        sameAs: [INSTAGRAM_NUCLEO, INSTAGRAM],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_TAGLINE,
        inLanguage: "pt-BR",
        publisher: { "@id": ORG_ID },
      },
      ...team.map((member) => ({
        "@type": "Person",
        "@id": personId(member.id),
        name: member.name,
        jobTitle: member.role,
        description: member.bio,
        image: `${SITE_URL}${member.portrait}`,
        url: `${SITE_URL}/equipe#${member.id}`,
        worksFor: { "@id": ORG_ID },
        knowsAbout: member.knowsAbout,
        hasCredential: member.credentials.map((credential) => ({
          "@type": "EducationalOccupationalCredential",
          name: credential,
        })),
        ...(member.sameAs ? { sameAs: member.sameAs } : {}),
      })),
    ],
  };
}

export function buildServiceGraph(service: ServiceItem) {
  const pageUrl = `${SITE_URL}/servicos/${service.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#servico`,
        name: service.title,
        alternateName: `${service.short} em Santos e Baixada Santista`,
        serviceType: service.short,
        description: service.directAnswer,
        url: pageUrl,
        provider: { "@id": ORG_ID },
        areaServed: AREA_SERVED_GRAPH,
        audience: {
          "@type": "Audience",
          audienceType: "Crianças, estudantes e famílias da Baixada Santista, Litoral e Estado de São Paulo",
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceLocation: {
            "@type": "Place",
            name: `${SITE_NAME} — Sede Santos`,
            address: {
              "@type": "PostalAddress",
              streetAddress: `${ADDRESS.street} — ${ADDRESS.neighborhood}`,
              addressLocality: ADDRESS.city,
              addressRegion: ADDRESS.state,
              postalCode: ADDRESS.postalCode,
              addressCountry: ADDRESS.country,
            },
          },
          servicePhone: {
            "@type": "ContactPoint",
            telephone: PHONE_E164,
            contactType: "reservations",
          },
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.seoTitle,
        description: service.metaDescription,
        inLanguage: "pt-BR",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": `${pageUrl}#servico` },
        dateModified: CONTENT_UPDATED_AT,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".geo-answer-box", ".page-hero h1"],
        },
      },
      buildBreadcrumbSchema([
        { name: "Início", path: "/" },
        { name: "Atendimentos", path: "/servicos" },
        { name: service.short, path: `/servicos/${service.id}` },
      ]),
      buildFaqSchema(service.faqs),
    ],
  };
}

export function buildRegionGraph(region: RegionPageData) {
  const pageUrl = `${SITE_URL}/regioes/${region.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: region.seoTitle,
        description: region.metaDescription,
        inLanguage: "pt-BR",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        datePublished: CONTENT_UPDATED_AT,
        dateModified: CONTENT_UPDATED_AT,
        mentions: region.coveredPlaces.map((place) => ({ "@type": "Place", name: `${place}, ${region.name}, SP` })),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".geo-answer-box", ".page-hero h1"],
        },
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#atendimento-regional`,
        name: `Neuropsicopedagogia, apoio escolar e orientação parental para famílias de ${region.name}`,
        description: region.directAnswer,
        url: pageUrl,
        provider: { "@id": ORG_ID },
        areaServed: {
          "@type": region.group === "estado-sp" ? "State" : region.group === "litoral-sp" ? "AdministrativeArea" : "City",
          name: region.name,
        },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceLocation: {
            "@type": "Place",
            name: `${SITE_NAME} — Vila São Jorge, Santos (SP)`,
            address: {
              "@type": "PostalAddress",
              streetAddress: `${ADDRESS.street} — ${ADDRESS.neighborhood}`,
              addressLocality: ADDRESS.city,
              addressRegion: ADDRESS.state,
              postalCode: ADDRESS.postalCode,
              addressCountry: ADDRESS.country,
            },
          },
        },
      },
      buildBreadcrumbSchema([
        { name: "Início", path: "/" },
        { name: "Regiões atendidas", path: "/regioes" },
        { name: region.shortName, path: `/regioes/${region.slug}` },
      ]),
      buildFaqSchema(region.faqs),
    ],
  };
}

export function buildArticleGraph(guide: GuideArticle) {
  const pageUrl = `${SITE_URL}/conteudos/${guide.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#artigo`,
        headline: guide.title,
        name: guide.seoTitle,
        description: guide.metaDescription,
        abstract: guide.directAnswer,
        inLanguage: "pt-BR",
        articleSection: guide.category,
        keywords: guide.keywords.join(", "),
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        author: { "@id": personId(guide.authorId) },
        publisher: { "@id": ORG_ID },
        image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        about: guide.keywords.map((kw) => ({ "@type": "Thing", name: kw })),
        citation: guide.citations.map((item) => ({
          "@type": "CreativeWork",
          name: item.label,
          description: item.detail,
          url: item.url,
        })),
        spatialCoverage: {
          "@type": "State",
          name: "São Paulo",
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".geo-answer-box", ".page-hero h1"],
        },
      },
      buildBreadcrumbSchema([
        { name: "Início", path: "/" },
        { name: "Conteúdos", path: "/conteudos" },
        { name: guide.shortTitle, path: `/conteudos/${guide.slug}` },
      ]),
      buildFaqSchema(guide.faqs),
    ],
  };
}

export function buildCollectionGraph(input: {
  path: string;
  name: string;
  description: string;
  breadcrumbName: string;
  items: { name: string; path: string }[];
}) {
  const pageUrl = `${SITE_URL}${input.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#colecao`,
        url: pageUrl,
        name: input.name,
        description: input.description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        dateModified: CONTENT_UPDATED_AT,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: input.items.length,
          itemListElement: input.items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            url: `${SITE_URL}${item.path}`,
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Início", path: "/" },
        { name: input.breadcrumbName, path: input.path },
      ]),
    ],
  };
}

export function buildTeamGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/equipe#perfil`,
        url: `${SITE_URL}/equipe`,
        name: `Equipe do ${SITE_NAME}`,
        inLanguage: "pt-BR",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
        dateModified: CONTENT_UPDATED_AT,
      },
      buildBreadcrumbSchema([
        { name: "Início", path: "/" },
        { name: "Nossa equipe", path: "/equipe" },
      ]),
    ],
  };
}
