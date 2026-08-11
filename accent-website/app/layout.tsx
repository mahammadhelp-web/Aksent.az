import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/layouts/SmoothScrollProvider";
import WhatsAppWidget from "@/components/ui/WhatsAppWidget";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://accnet.az";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap", // Ensure text is visible during load
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aksent Reklam | Reklam agentliyi Bakı",
    template: "%s | Aksent Reklam",
  },
  description: "Aksent Reklam — Azərbaycanda peşəkar reklam agentliyi. Çöl reklamları, brendinq, sərgi stendləri və rəqəmsal monitorlar xidmətləri.",
  keywords: [
    "reklam agentliyi bakı",
    "çöl reklamları",
    "brendinq",
    "dizayn",
    "sərgi stendləri",
    "led monitorlar",
    "rəqəmsal reklam",
    "display",
    "prezident stendləri",
    "bakı reklam firmaları",
  ],
  authors: [{ name: "Aksent Reklam" }],
  creator: "Aksent Reklam",
  publisher: "Aksent Reklam",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Aksent Reklam",
    title: "Aksent Reklam | Reklam agentliyi Bakı",
    description: "Çöl reklamları, brendinq, sərgi stendləri və rəqəmsal monitorlar xidmətləri.",
    locale: "az_AZ",
    images: [
      {
        url: "/general/logo.webp",
        width: 1200,
        height: 630,
        alt: "Aksent Reklam Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aksent Reklam | Reklam agentliyi Bakı",
    description: "Çöl reklamları, brendinq, sərgi stendləri və rəqəmsal monitorlar xidmətləri.",
    images: ["/general/logo.webp"],
  },
  icons: {
    icon: "/general/favicon.webp",
    apple: "/general/favicon.webp",
  },
  manifest: "/manifest.json",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Aksent Reklam",
      "image": `${siteUrl}/general/logo.webp`,
      "@id": `${siteUrl}/#localbusiness`,
      "url": siteUrl,
      "telephone": "+994-55-444-40-00",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Ziya Bünyadov pr.",
        "addressLocality": "Baku",
        "addressCountry": "AZ"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 40.4093,
        "longitude": 49.8671
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "09:00",
        "closes": "18:00"
      },
      "sameAs": [
        "https://www.instagram.com/aksentgroup/",
        "https://www.facebook.com/aksentgroup/"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Aksent Reklam",
      "url": siteUrl,
      "logo": `${siteUrl}/general/logo.webp`
    }
  ];

  return (
    <html lang="az">
      <body className={`${inter.variable} font-sans antialiased`}>
        <SmoothScrollProvider>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />

          {children}
          <WhatsAppWidget />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
