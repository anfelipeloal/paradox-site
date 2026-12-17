import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import { siteUrl } from "./site";

const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "PARADOX", template: "%s | PARADOX" },
  description: "Parece chiste. Pero no lo es. Ropa colombiana con ideas que se llevan puestas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" className={`${jetBrainsMono.variable} ${inter.variable}`}>
      <body className="flex min-h-svh flex-col font-sans antialiased">
        <a
          href="#contenido"
          className="bg-accent sr-only z-10 p-4 font-mono focus:not-sr-only focus:absolute"
        >
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" className="flex flex-1 flex-col px-6 pb-16 sm:px-12">
          {children}
        </main>
      </body>
    </html>
  );
}
