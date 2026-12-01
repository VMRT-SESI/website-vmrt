import type { Metadata, Viewport } from "next";
import { unstable_ViewTransition as ViewTransition } from "react";
import { League_Spartan, Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollFx from "@/components/ScrollFx";
import "./globals.css";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league",
  weight: ["500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
});

const description =
  "VMRT – Vila das Mercês Robotic Team. Equipe de robótica do SESI Vila das Mercês (São Paulo) desde 2016, competindo na FIRST LEGO League e na OBR e organizando o Torneio VMRT.";

export const metadata: Metadata = {
  metadataBase: new URL("https://vmrt.vercel.app"),
  title: {
    default: "VMRT • Vila das Mercês Robotic Team",
    template: "%s • VMRT",
  },
  description,
  keywords: [
    "VMRT",
    "robótica",
    "FIRST LEGO League",
    "FLL",
    "OBR",
    "SESI",
    "Vila das Mercês",
    "Torneio VMRT",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "VMRT",
    title: "VMRT • Vila das Mercês Robotic Team",
    description,
    images: [{ url: "/equipe.jpeg", width: 1600, height: 1200, alt: "Equipe VMRT" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "VMRT • Vila das Mercês Robotic Team",
    description,
    images: ["/equipe.jpeg"],
  },
  icons: { apple: "/logo-vmrt-escuro.png" },
};

export const viewport: Viewport = {
  themeColor: "#f4efe6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" data-theme="vmrt" suppressHydrationWarning>
      <head>
        {/* Decide, antes da primeira pintura, se as animações de scroll usam
            o CSS nativo (animation-timeline) ou o polyfill (ScrollFx). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add(window.CSS&&CSS.supports("animation-timeline: view()")?"fx-native":"fx-poly")`,
          }}
        />
      </head>
      <body
        className={`${leagueSpartan.variable} ${montserrat.variable} antialiased bg-base-100 text-base-content`}
      >
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
        >
          Pular para o conteúdo
        </a>
        <Navbar />
        {/* Cada navegação anima o conteúdo com as classes .page (ver globals.css) */}
        <ViewTransition default="page">
          <div id="conteudo">{children}</div>
        </ViewTransition>
        <Footer />
        <ScrollFx />
      </body>
    </html>
  );
}
