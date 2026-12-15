import type { Metadata } from "next";
import { Hanken_Grotesk, Mona_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { EMAIL } from "@/lib/contacto";
import MigaDePanLd from "@/lib/MigaDePanLd";

// Titulares: Mona Sans semiancha (wdth 112), técnica y refinada.
const display = Mona_Sans({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-display",
});

// Texto: Hanken Grotesk, legible en párrafos técnicos.
const body = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const SITIO = "https://www.lynxsurfaces.com";
const LOGO = `${SITIO}/apple-icon`;

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: {
    default: "LYNX | Superficie sólida acrílica termoformada e instalada",
    template: "%s | LYNX",
  },
  // La descripción vive en cada página (la portada la define en page.tsx) para
  // que la 404 no herede la de la portada.
  keywords: [
    "superficie sólida acrílica",
    "termoformado",
    "juntas invisibles",
    "arquitectura médica",
    "cubiertas inmunes a bacterias",
    "cocinas de lujo",
    "acabado monolítico",
    "instalación profesional",
    "Guadalajara",
  ],
  openGraph: {
    title: "LYNX Superficies Sólidas",
    description: "Diseño sin límites, superficies perfectas.",
    type: "website",
    locale: "es_MX",
    siteName: "LYNX Superficies Sólidas",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

// Solo datos confirmados. TODO: telephone y address cuando el cliente
// confirme el contacto oficial (PLAN.md §8).
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LYNX Superficies Sólidas",
  url: SITIO,
  logo: LOGO,
  email: EMAIL,
  areaServed: "MX",
  description:
    "Fabricación, termoformado e instalación de superficies sólidas acrílicas.",
};

const SITIO_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "LYNX Superficies Sólidas",
  url: SITIO,
  inLanguage: "es-MX",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased min-h-dvh flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITIO_JSON_LD) }}
        />
        <MigaDePanLd />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-blanco focus:px-4 focus:py-2 focus:rounded-md"
        >
          Saltar al contenido
        </a>
        <Nav />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
