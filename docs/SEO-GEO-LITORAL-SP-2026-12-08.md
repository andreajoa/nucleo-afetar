# Plano Técnico — SEO, GEO e Arquitetura RAG (Litoral e Estado de São Paulo)

Data: 08/12/2026  
Projeto: **Programa Núcleo Afetar** (`https://www.nucleoafetar.com.br`)  
Branch: `feat/seo-geo-litoral-sp` (a partir de `main`)

## 1. Premissas Operacionais e E-E-A-T (Não Negociáveis)
- **Atendimento 100% presencial em Santos:** Rua Domingos José Martins, 501 — Vila São Jorge, Santos – SP, CEP 11085-800 (coordenadas verificadas: `-23.9488`, `-46.3685`), segunda a sexta, das 8h às 18h, mediante agendamento prévio.
- **Área de atendimento real:** sede em Santos recebendo famílias da **Baixada Santista** (Santos, São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém e Peruíbe), de **todo o Litoral de São Paulo** (Litoral Norte: São Sebastião, Caraguatatuba, Ilhabela, Ubatuba; Litoral Sul / Vale do Ribeira: Iguape, Ilha Comprida, Cananéia, Itariri, Pedro de Toledo, Registro) e do **Estado de São Paulo** (Grande São Paulo, ABC Paulista e Interior que se deslocam até Santos).
- **Contatos oficiais:** e-mail `contato@nucleoafetar.com.br`, WhatsApp `(13) 99774-2274` (`+55-13-99774-2274`), Instagram `@nucleoafetar` e `@neuromargarethapoio`.
- **Integridade editorial:** nenhuma filial fictícia, nenhum atendimento online não ofertado, nenhuma avaliação ou credencial fabricada; reforço explícito da natureza educacional (não substitui acompanhamento médico, psicológico ou fonoaudiológico).

## 2. Arquitetura de Conteúdo e URLs
1. **7 Páginas de Serviço otimizadas (`/servicos/[slug]`):**
   - Títulos, meta descriptions, OG/Twitter, respostas diretas (TL;DR 40–60 palavras para chunking RAG), tabela prática, FAQ específica (`FAQPage`), `Service` + `BreadcrumbList` com `areaServed` abrangendo Baixada Santista, Litoral e Estado de SP, e links cruzados para regiões e guias.
2. **Hub Regional + 12 Páginas Regionais Únicas (`/regioes` e `/regioes/[slug]`):**
   - 9 cidades da Baixada Santista: `santos`, `sao-vicente`, `praia-grande`, `guaruja`, `cubatao`, `bertioga`, `mongagua`, `itanhaem`, `peruibe`.
   - 3 hubs macrorregionais: `litoral-norte-sp`, `litoral-sul-sp`, `estado-de-sao-paulo`.
   - Conteúdo não duplicado (anti-doorway): vias e rotas reais até a Vila São Jorge (Zona Noroeste de Santos), bairros atendidos, perfil local de demandas escolares, tabela logística, FAQs específicas por localidade e malha de links internos entre cidades vizinhas.
3. **Central de Conhecimento + 30 Guias Long-Tail (`/conteudos` e `/conteudos/[slug]`):**
   - 30 artigos autorais (14 da onda 1 + 16 da onda 2 de alto volume em SP: CIPTEA em SP, SUS/Policlínica/CER/CREN/CAPSi em Santos e SP, sinais de autismo leve na escola, avaliação neuropsicopedagógica, AEE vs. reforço, criança agitada, autismo nível 1, relatório escolar para neuropediatra, troca de letras p/b/f/v/d/t e escrita espelhada, disgrafia/disortografia, atividades de consciência fonológica, interpretação de texto, atraso na fala e alfabetização, hipóteses de escrita, memória operacional e recusa escolar) em formato **Answer-First / GEO-RAG**.
   - Preservação das 3 publicações externas de Margareth Almeida no jornal *O Centro-Oeste* em bloco separado.

## 3. Camada Técnica Cutting-Edge (SEO + GEO + RAG)
- **`lib/schema.ts`:** Knowledge Graph JSON-LD (`@graph` com `@id` interligados) cobrindo `EducationalOrganization` + `LocalBusiness` + `ProfessionalService`, `WebSite`, `Person` (`hasCredential`, `knowsAbout`), `OfferCatalog`, `Service`, `Article`, `FAQPage`, `BreadcrumbList` e `SpeakableSpecification`, com `GeoCoordinates` verificadas e `sameAs` / conceitos de domínio.
- **`app/robots.ts`:** permissão explícita para crawlers de busca e IA (`Googlebot`, `Google-Extended`, `Bingbot`, `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-SearchBot`, `anthropic-ai`, `Applebot`, `Applebot-Extended`, `DuckAssistBot`, `Meta-ExternalAgent`) e bloqueio de `/painel` e `/api/`.
- **`app/sitemap.ts`:** todas as rotas institucionais, serviços, regiões e guias com `lastModified` e prioridades escalonadas.
- **`public/llms.txt` + `app/llms-full.txt/route.ts`:** índice limpo padrão `llmstxt.org` e corpus completo em Markdown gerado automaticamente da Single Source of Truth.
- **`app/knowledge.json/route.ts`:** corpus JSON estruturado e pré-segmentado em chunks (`chunks[]`) para ingestão por pipelines RAG, agentes e buscas semânticas.
- **`app/feed.xml/route.ts`:** RSS 2.0 dos guias com link de descoberta no `<head>`.
- **IndexNow:** arquivo de verificação em `public/` + script `scripts/submit-indexnow.mjs` para notificar Bing/IndexNow (que alimentam ChatGPT Search, Copilot e Perplexity) pós-deploy.
- **`app/painel/page.tsx`:** mapeamento ampliado de origens de IA (ChatGPT, Perplexity, Claude, Gemini, Copilot, Brave, DuckDuckGo) e nomes legíveis para rotas `/regioes/` e `/servicos/`.

## 4. Verificação e Qualidade
- `npm run check` (`tsc --noEmit`) e `npm run build` sem erros.
- Auditoria de rotas renderizadas (HTTP 200, JSON-LD válido, H1 único, canonical, OG, `llms.txt`, `llms-full.txt`, `knowledge.json`, `feed.xml`, `robots.txt`, `sitemap.xml`).
- Verificação visual e responsiva (desktop, tablet, mobile 390px, narrow 320px) sem overflow horizontal.
- Execução dos scripts de validação SEO/GEO.

## 5. Checklist Pós-Deploy (Ações Externas)
1. **Merge e deploy na Vercel:** publicar `feat/seo-geo-litoral-sp` em `main` e confirmar que `https://www.nucleoafetar.com.br/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/knowledge.json` e `/feed.xml` respondem HTTP 200.
2. **Notificar Bing / ChatGPT Search / Perplexity via IndexNow:** rodar `npm run indexnow` após o deploy para enviar todas as URLs canônicas imediatamente.
3. **Google Search Console & Bing Webmaster Tools:** reenviar `https://www.nucleoafetar.com.br/sitemap.xml` e acompanhar impressões de cauda longa em `/regioes/*` e `/conteudos/*`.
4. **Perfil da Empresa no Google (Google Business Profile):** manter endereço único em Vila São Jorge (Santos – SP), WhatsApp `(13) 99774-2274`, horário seg–sex 8h–18h, fotos reais da sala e áreas de cobertura incluindo todas as 9 cidades da Baixada Santista.
5. **Painel de visitas (`/painel`):** acompanhar a nova classificação de tráfego vindo de Google, Bing, ChatGPT, Perplexity, Claude, Gemini e Copilot.
