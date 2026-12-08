export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { CONTENT_UPDATED_AT, SITE_URL, services } from "@/lib/data";
import { regionPages } from "@/lib/regions";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${CONTENT_UPDATED_AT}T12:00:00-03:00`);

  const coreEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/servicos`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/regioes`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/conteudos`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/contato`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/perguntas-frequentes`, lastModified, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/equipe`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/sobre`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/privacidade`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/termos-de-uso`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookies`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/acessibilidade`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${SITE_URL}/servicos/${service.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const regionEntries: MetadataRoute.Sitemap = regionPages.map((region) => ({
    url: `${SITE_URL}/regioes/${region.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: region.slug === "santos" || region.slug === "estado-de-sao-paulo" ? 0.9 : 0.85,
  }));

  const guideEntries: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${SITE_URL}/conteudos/${guide.slug}`,
    lastModified: new Date(`${guide.updatedAt}T12:00:00-03:00`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...coreEntries, ...serviceEntries, ...regionEntries, ...guideEntries];
}
