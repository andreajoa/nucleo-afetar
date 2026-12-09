import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Analytics } from "@/components/Analytics";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/data";
import { buildGlobalGraph } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Neuropsicopedagogia em Santos, Baixada Santista, Litoral e Estado de SP`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_TAGLINE} Apoio neuropsicopedagógico, reforço escolar, educação inclusiva e orientação parental presencial em Santos (Vila São Jorge), acolhendo famílias de toda a Baixada Santista, Litoral e Estado de São Paulo.`,
  applicationName: SITE_NAME,
  keywords: [
    "neuropsicopedagogia Santos",
    "neuropsicopedagogia Baixada Santista",
    "neuropsicopedagoga Litoral de São Paulo",
    "neuropsicopedagogia Estado de São Paulo",
    "orientação parental Santos São Vicente Praia Grande",
    "educação inclusiva Guarujá Cubatão Bertioga",
    "reforço escolar Mongaguá Itanhaém Peruíbe",
    "apoio escolar autismo TEA TDAH dislexia SP",
    "PEI AEE profissional de apoio escolar São Paulo",
  ],
  alternates: {
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Neuropsicopedagogia em Santos, Litoral e Estado de SP`,
    description: `${SITE_TAGLINE} Atendimento presencial em Santos (SP) para famílias da Baixada Santista, Litoral Norte, Litoral Sul e Estado de São Paulo.`,
    images: [
      {
        url: "/images/equipe-nucleo-afetar.webp",
        width: 1122,
        height: 1402,
        alt: "Equipe do Programa Núcleo Afetar em Santos (SP)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Neuropsicopedagogia em Santos, Litoral e SP`,
    description: `${SITE_TAGLINE} Apoio neuropsicopedagógico, educação inclusiva e orientação parental presencial em Santos (SP).`,
    images: ["/images/equipe-nucleo-afetar.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/apple-icon.png",
  },
  verification: {
    other: {
      "msvalidate.01": "44BB1F5090F19C32CDB3EB2C3D47CBF9",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F4ED",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const globalSchema = buildGlobalGraph();

  return (
    <html lang="pt-BR">
      <head>
        <link rel="alternate" type="text/plain" title="LLMs" href="/llms.txt" />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
