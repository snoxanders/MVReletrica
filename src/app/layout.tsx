import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import JsonLd from "../components/JsonLd";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MVR - Remodelações e Eletricidade em Lisboa e Coimbra | Orçamentos Grátis",
  description:
    "Serviços profissionais de eletricidade e remodelação em Lisboa e Coimbra. Instalações elétricas, remodelação de apartamentos, cozinhas e casas de banho. Peça orçamento grátis.",
  keywords: [
    "eletricista lisboa",
    "eletricista coimbra",
    "remodelação apartamento lisboa",
    "remodelação apartamento coimbra",
    "remodelação cozinha",
    "remodelação casa de banho",
    "instalação elétrica",
    "eletricista famões",
    "remodelação odivelas",
    "eletricista amadora",
    "remodelações lisboa",
    "remodelações coimbra",
    "obras e remodelações",
  ],
  authors: [{ name: "MVR - Remodelações e Eletricidade" }],
  openGraph: {
    title: "MVR - Remodelações e Eletricidade em Lisboa e Coimbra",
    description:
      "Transformamos espaços com soluções elétricas e remodelações profissionais. Peça orçamento grátis.",
    type: "website",
    locale: "pt_PT",
    siteName: "MVR - Remodelações e Eletricidade",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "MVR - Remodelações e Eletricidade",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MVR - Remodelações e Eletricidade em Lisboa e Coimbra",
    description:
      "Serviços profissionais de eletricidade e remodelação. Peça orçamento grátis.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <JsonLd />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
