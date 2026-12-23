import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DermNexus: cilt bakım ürünlerin birlikte kullanılır mı?",
  description:
    "Farklı markaların cilt bakım ürünlerini içindekiler listesinden karşılaştırır, aynı gece kullanılmaması gerekenleri nedeniyle gösterir.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
