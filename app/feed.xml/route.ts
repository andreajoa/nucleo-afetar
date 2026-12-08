export const dynamic = "force-static";
import { CONTENT_UPDATED_AT, EMAIL, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/data";
import { guides } from "@/lib/guides";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const buildDate = new Date(`${CONTENT_UPDATED_AT}T12:00:00-03:00`).toUTCString();
  const itemsXml = guides
    .map((guide) => {
      const link = `${SITE_URL}/conteudos/${guide.slug}`;
      const pubDate = new Date(`${guide.publishedAt}T12:00:00-03:00`).toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(guide.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <category>${escapeXml(guide.category)}</category>`,
        `      <author>${escapeXml(EMAIL)} (${escapeXml(guide.authorName)})</author>`,
        `      <description>${escapeXml(guide.directAnswer)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} — Guias de Neuropsicopedagogia, Inclusão e Aprendizagem (SP e Litoral)</title>
    <link>${escapeXml(SITE_URL)}/conteudos</link>
    <description>${escapeXml(SITE_TAGLINE)} Conteúdos autorais sobre neuropsicopedagogia, alfabetização, autismo, TDAH, direitos escolares em São Paulo e orientação parental.</description>
    <language>pt-BR</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${escapeXml(SITE_URL)}/feed.xml" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
