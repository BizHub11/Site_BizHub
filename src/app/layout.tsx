import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "BizHub Business Intelligence — Internacionalização Brasil → EUA",
    template: "%s | BizHub Business Intelligence",
  },
  description:
    "Consultoria de internacionalização para empresas brasileiras: estudo de mercado, plano de negócios, go-to-market e operação nos Estados Unidos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${sora.variable} antialiased`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
