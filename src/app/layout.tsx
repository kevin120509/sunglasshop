import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import ImageProtection from "@/components/ImageProtection";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Sunglass Shop Óptica | Lentes y Armazones en Plaza Dorada, Mérida",
  description:
    "Encuentra lentes oftálmicos, armazones, lentes de sol y servicios ópticos en Sunglass Shop Óptica, ubicada en Plaza Dorada, Mérida, Yucatán.",
  keywords: [
    "Sunglass Shop Óptica",
    "óptica Plaza Dorada",
    "óptica en Mérida",
    "lentes en Mérida",
    "armazones en Mérida",
    "lentes de sol Mérida",
    "examen de la vista Plaza Dorada",
    "micas graduadas Mérida"
  ],
  authors: [{ name: "Sunglass Shop Óptica" }],
  openGraph: {
    title: "Sunglass Shop Óptica | Plaza Dorada, Mérida",
    description:
      "Lentes, armazones y servicios ópticos en Plaza Dorada, Mérida, Yucatán. Conoce nuestras opciones y visítanos.",
    url: "https://www.opticasunglasshop.com.mx/",
    siteName: "Sunglass Shop Óptica",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "https://www.opticasunglasshop.com.mx/images/og_sunglass_shop.png",
        width: 1200,
        height: 630,
        alt: "Sunglass Shop Óptica Plaza Dorada Mérida"
      }
    ]
  },
  alternates: {
    canonical: "https://www.opticasunglasshop.com.mx/"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} scroll-smooth`}>
      <head>
        <LocalBusinessSchema />
      </head>
      <body className="font-sans flex flex-col min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-red-600 focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          Saltar al contenido principal
        </a>
        <noscript>
          <style>{".reveal-motion{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <ImageProtection />
        <Header />
        <main id="main" className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
