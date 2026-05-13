import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kopilka.chat";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#047857",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Kopilka — учёт финансов в Telegram, любые валюты, голосом и текстом",
    template: "%s — Kopilka",
  },
  description:
    "Telegram-бот для учёта расходов в любых валютах. Фиат и крипто, голосом или текстом, конвертации с твоим реальным курсом. Без приложений и обучения.",
  applicationName: "Kopilka",
  keywords: [
    "учёт расходов",
    "telegram бот учёт финансов",
    "мультивалютный учёт",
    "учёт расходов экспата",
    "голосовой учёт расходов",
    "семейный бюджет",
    "учёт расходов в нескольких валютах",
    "kopilka",
  ],
  authors: [{ name: "Kopilka" }],
  alternates: {
    canonical: "/",
    languages: { "ru-RU": "/" },
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: "Kopilka",
    url: "/",
    title:
      "Kopilka — учёт финансов в Telegram, любые валюты, голосом и текстом",
    description:
      "Telegram-бот для учёта расходов в любых валютах. Фиат и крипто, голосом или текстом. Без приложений и обучения.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Kopilka — учёт финансов экспата в Telegram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kopilka — учёт финансов в Telegram",
    description:
      "Любые валюты, фиат и крипто. Голосом или текстом. Без приложений.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Kopilka",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Telegram",
    description:
      "Telegram-бот для учёта расходов в любых валютах. Фиат и крипто, голосом или текстом, конвертации с твоим реальным курсом.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    url: SITE_URL,
  };

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Kopilka",
    url: SITE_URL,
    logo: `${SITE_URL}/icon`,
  };

  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Script
          id="schema-software"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplication),
          }}
        />
        <Script
          id="schema-org"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
      </body>
    </html>
  );
}
