#!/usr/bin/env node
/**
 * Submete todas as URLs canônicas do Programa Núcleo Afetar para a API IndexNow
 * (Bing, Yandex, Seznam e parceiros usados por ChatGPT Search, Copilot e Perplexity).
 *
 * Uso pós-deploy:
 *   npm run indexnow
 *   SITE_URL=https://www.nucleoafetar.com.br node scripts/submit-indexnow.mjs
 */

const SITE_URL = (process.env.SITE_URL || "https://www.nucleoafetar.com.br").replace(/\/$/, "");
const INDEXNOW_KEY = "nucleoafetar-indexnow-9f4c2a8b7e1d6034";

async function main() {
  const host = new URL(SITE_URL).host;
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  console.log(`Lendo sitemap publicado: ${sitemapUrl}`);

  const res = await fetch(sitemapUrl, { headers: { "User-Agent": "nucleoafetar-indexnow/1.0" } });
  if (!res.ok) {
    throw new Error(`Falha ao buscar sitemap (${res.status} ${res.statusText})`);
  }

  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const extras = [`${SITE_URL}/llms.txt`, `${SITE_URL}/llms-full.txt`, `${SITE_URL}/feed.xml`];
  const urlList = Array.from(new Set([...urls, ...extras]));

  console.log(`Enviando ${urlList.length} URLs para IndexNow...`);

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(`IndexNow respondeu ${response.status}: ${body}`);
  }

  console.log(`IndexNow aceitou ${urlList.length} URLs (HTTP ${response.status}).`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
