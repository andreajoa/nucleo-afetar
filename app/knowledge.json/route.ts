export const dynamic = "force-static";
import {
  ADDRESS,
  ALL_SERVED_CITIES,
  CONTENT_UPDATED_AT,
  EDUCATIONAL_SCOPE_NOTICE,
  EMAIL,
  EXTERNAL_ARTICLES,
  INSTAGRAM,
  INSTAGRAM_NUCLEO,
  LITORAL_NORTE_CITIES,
  LITORAL_SUL_VALE_CITIES,
  OPENING_HOURS_TEXT,
  PHONE_DISPLAY,
  PHONE_E164,
  SERVICE_DELIVERY_NOTE,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  faqs,
  regions,
  services,
  team,
} from "@/lib/data";
import { regionPages } from "@/lib/regions";
import { guides } from "@/lib/guides";

type RagChunk = {
  id: string;
  url: string;
  type: "organization" | "service" | "region" | "guide" | "faq";
  topic: string;
  geoScope: string;
  question: string;
  answer: string;
  updatedAt: string;
};

export function GET() {
  const chunks: RagChunk[] = [
    {
      id: "org-overview",
      url: SITE_URL,
      type: "organization",
      topic: "Identidade, endereço e modalidade do Programa Núcleo Afetar",
      geoScope: "Santos, Baixada Santista, Litoral e Estado de São Paulo",
      question: "O que é o Programa Núcleo Afetar, onde fica e como funciona o atendimento?",
      answer: `${SITE_NAME} oferece apoio neuropsicopedagógico, acompanhamento pedagógico, reforço escolar, intervenções pedagógicas individualizadas, apoio à educação inclusiva e orientação parental com propósito social. ${SERVICE_DELIVERY_NOTE} Endereço: ${ADDRESS.full}. Horário: ${OPENING_HOURS_TEXT}. WhatsApp: ${PHONE_DISPLAY}. E-mail: ${EMAIL}. ${EDUCATIONAL_SCOPE_NOTICE}`,
      updatedAt: CONTENT_UPDATED_AT,
    },
    ...services.map((service) => ({
      id: `service-${service.id}`,
      url: `${SITE_URL}/servicos/${service.id}`,
      type: "service" as const,
      topic: service.title,
      geoScope: "Santos, Baixada Santista, Litoral e Estado de São Paulo",
      question: `Como funciona ${service.title.toLowerCase()} no Programa Núcleo Afetar em Santos?`,
      answer: `${service.directAnswer} ${service.whatItIsNot}`,
      updatedAt: CONTENT_UPDATED_AT,
    })),
    ...regionPages.map((region) => ({
      id: `region-${region.slug}`,
      url: `${SITE_URL}/regioes/${region.slug}`,
      type: "region" as const,
      topic: `Atendimento para famílias de ${region.name}`,
      geoScope: `${region.name} (${region.groupLabel})`,
      question: `Como famílias de ${region.name} acessam neuropsicopedagogia e apoio escolar no Programa Núcleo Afetar?`,
      answer: `${region.directAnswer} Acesso: ${region.accessSummary}`,
      updatedAt: CONTENT_UPDATED_AT,
    })),
    ...guides.flatMap((guide) => [
      {
        id: `guide-${guide.slug}-summary`,
        url: `${SITE_URL}/conteudos/${guide.slug}`,
        type: "guide" as const,
        topic: guide.category,
        geoScope: guide.geoScope,
        question: guide.title,
        answer: guide.directAnswer,
        updatedAt: guide.updatedAt,
      },
      ...guide.faqs.map((faq, index) => ({
        id: `guide-${guide.slug}-faq-${index + 1}`,
        url: `${SITE_URL}/conteudos/${guide.slug}`,
        type: "faq" as const,
        topic: guide.category,
        geoScope: guide.geoScope,
        question: faq.q,
        answer: faq.a,
        updatedAt: guide.updatedAt,
      })),
    ]),
    ...faqs.map((faq, index) => ({
      id: `global-faq-${index + 1}`,
      url: `${SITE_URL}/perguntas-frequentes`,
      type: "faq" as const,
      topic: "Perguntas frequentes",
      geoScope: "Santos, Baixada Santista, Litoral e Estado de São Paulo",
      question: faq.q,
      answer: faq.a,
      updatedAt: CONTENT_UPDATED_AT,
    })),
  ];

  const payload = {
    schemaVersion: "2026.1",
    generatedAt: CONTENT_UPDATED_AT,
    language: "pt-BR",
    organization: {
      name: SITE_NAME,
      tagline: SITE_TAGLINE,
      url: SITE_URL,
      serviceDeliveryModel: "100% presencial em Santos (SP) mediante agendamento prévio",
      onlineServiceOffered: false,
      scopeNotice: EDUCATIONAL_SCOPE_NOTICE,
      address: ADDRESS,
      openingHours: OPENING_HOURS_TEXT,
      contact: {
        email: EMAIL,
        whatsappDisplay: PHONE_DISPLAY,
        whatsappE164: PHONE_E164,
        instagram: [INSTAGRAM_NUCLEO, INSTAGRAM],
      },
    },
    geographicCoverage: {
      headquartersCity: "Santos – SP (Vila São Jorge, Zona Noroeste)",
      baixadaSantista: [...regions],
      litoralNorteSP: [...LITORAL_NORTE_CITIES],
      litoralSulAndVale: [...LITORAL_SUL_VALE_CITIES],
      allServedCities: [...ALL_SERVED_CITIES],
      state: "São Paulo",
    },
    team: team.map((member) => ({
      id: member.id,
      name: member.name,
      role: member.role,
      credentials: member.credentials,
      knowsAbout: member.knowsAbout,
      bio: member.bio,
    })),
    services: services.map((service) => ({
      id: service.id,
      title: service.title,
      url: `${SITE_URL}/servicos/${service.id}`,
      directAnswer: service.directAnswer,
      whatItIsNot: service.whatItIsNot,
    })),
    regions: regionPages.map((region) => ({
      slug: region.slug,
      name: region.name,
      group: region.groupLabel,
      url: `${SITE_URL}/regioes/${region.slug}`,
      directAnswer: region.directAnswer,
      accessSummary: region.accessSummary,
      coveredPlaces: region.coveredPlaces,
    })),
    guides: guides.map((guide) => ({
      slug: guide.slug,
      title: guide.title,
      category: guide.category,
      url: `${SITE_URL}/conteudos/${guide.slug}`,
      author: guide.authorName,
      updatedAt: guide.updatedAt,
      keywords: guide.keywords,
      directAnswer: guide.directAnswer,
      citations: guide.citations,
    })),
    externalPublications: EXTERNAL_ARTICLES,
    chunks,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
