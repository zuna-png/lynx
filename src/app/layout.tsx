import type { Metadata } from "next";
import { Hanken_Grotesk, Mona_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { EMAIL } from "@/lib/contacto";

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

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: {
    default: "LYNX | Superficies sólidas acrílicas termoformadas e instaladas",
    template: "%s | LYNX Superficies Sólidas",
  },
  description:
    "Superficie sólida acrílica 100% higiénica y no porosa. LYNX termoforma e instala con equipo propio: acabado monolítico con juntas invisibles para salud, cocinas de lujo y espacios de alto tráfico.",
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
    url: SITIO,
  },
};

// Solo datos confirmados. TODO: telephone y address cuando el cliente
// confirme el contacto oficial (PLAN.md §8).
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LYNX Superficies Sólidas",
  url: SITIO,
  email: EMAIL,
  areaServed: "MX",
  description:
    "Fabricación, termoformado e instalación de superficies sólidas acrílicas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased min-h-dvh flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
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
