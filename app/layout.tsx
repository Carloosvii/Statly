import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Statly — Estadísticas y picks de la Liga Mayor ONEFA",
    template: "%s · Statly",
  },
  description:
    "Estadísticas de cada jugador, resultados y picks entre amigos para la Liga Mayor ONEFA. Capturadas jugada por jugada.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={interTight.variable}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
