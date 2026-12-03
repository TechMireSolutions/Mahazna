import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { company } from "@/data/mahaznaData";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "Mahazna International | Import, Export & General Trading, Karachi",
    template: "%s | Mahazna International",
  },
  description:
    "FBR & PSW registered trading house in Karachi. Export textiles, non-woven bags and commodities from Pakistan; import machinery and goods from China.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: company.url,
    siteName: company.name,
    title: "Mahazna International | Global Trade, Built on Trust & Quality",
    description: company.footerAbout,
    images: [{ url: "/images/hero-port.jpg", width: 1400, height: 788, alt: company.name }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
