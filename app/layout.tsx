import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "../src/components/WhatsAppButton";
import WebKitBackgroundPreloader from "../src/components/WebKitBackgroundPreloader";
import JsonLd from "../src/components/JsonLd";
import {
  BRAND,
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  buildSiteNavigationElementJsonLd,
} from "../src/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const siteUrl = SITE_URL;
const siteTitle = `${SITE_NAME} | ${SITE_TAGLINE}`;
const siteDescription = SITE_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Kaluna Technology",
  },

  description: siteDescription,

  keywords: [
    "Kaluna Technology",
    "Smart IoT System",
    "Fleet Telemetry",
    "Industrial Automation",
    "IoT Management Indonesia",
    "Edge Computing",
    "Connected Devices",
    "MyBOS IoT",
  ],

  applicationName: "Kaluna Technology",

  authors: [
    {
      name: "Kaluna Technology",
      url: siteUrl,
    },
  ],

  creator: BRAND.name,
  publisher: `${BRAND.legalName.toUpperCase()} (${BRAND.parentOrganization.name.toUpperCase()})`,

  alternates: {
    canonical: "/",
  },

  manifest: "/manifest.webmanifest",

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

  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
  },

  appleWebApp: {
    capable: true,
    title: "Kaluna Technology",
    statusBarStyle: "black-translucent",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: "/",
    siteName: "Kaluna Technology",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/seo/kaluna-og.jpg",
        width: 1200,
        height: 630,
        alt: "Kaluna Technology - Smart IoT System & Industrial Telemetry Solutions",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/seo/kaluna-og.jpg"],
  },

  icons: {
    icon: [
      { url: BRAND.favicon.png48, sizes: "48x48", type: "image/png" },
      { url: BRAND.favicon.png96, sizes: "96x96", type: "image/png" },
      { url: BRAND.favicon.png192, sizes: "192x192", type: "image/png" },
      { url: BRAND.favicon.svg, type: "image/svg+xml" },
      { url: BRAND.favicon.ico, sizes: "any" },
      { url: BRAND.logo.path, sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: BRAND.favicon.apple, sizes: "180x180", type: "image/png" },
    ],
    shortcut: BRAND.favicon.ico,
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const rootSchema = {
  "@context": "https://schema.org",
  "@graph": [
    buildOrganizationJsonLd(),
    buildWebSiteJsonLd(),
    ...buildSiteNavigationElementJsonLd(),
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} style={{ backgroundColor: "#ffffff", color: "#171717" }}>
      <head>

        <link
          rel="preload"
          as="image"
          href="/image/projects/myboss-iot-system/1.webp"
          fetchPriority="high"
        />
        <link rel="dns-prefetch" href="//images.unsplash.com" />
        <link rel="dns-prefetch" href="//cdn.jsdelivr.net" />
        <script
          id="apple-webkit-safe-mode"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var ua = navigator.userAgent || '';
                var platform = navigator.platform || '';

                var isiOS =
                  /iPad|iPhone|iPod/.test(ua) ||
                  (platform === 'MacIntel' && navigator.maxTouchPoints > 1);

                var isMacSafari =
                  /Macintosh/.test(ua) &&
                  /Safari/.test(ua) &&
                  !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua);

                if (isiOS || isMacSafari) {
                  document.documentElement.classList.add('apple-webkit-safe');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col relative" style={{ backgroundColor: "#ffffff", color: "#171717" }}>
        <JsonLd id="root-entity-graph" data={rootSchema} />
        <div className="flex-1 flex flex-col">
          {children}
        </div>
        <WhatsAppButton />
        <WebKitBackgroundPreloader />
      </body>
    </html>
  );
}