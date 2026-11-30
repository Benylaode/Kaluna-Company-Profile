import type { Metadata } from "next";
import JsonLd from "../../src/components/JsonLd";

const siteUrl = "https://www.kalunatechnology.com";
const pageTitle = "Who We Are – Smart IoT & Automation Ecosystem";
const description =
  "Kenali Kaluna Technology, penyedia solusi Smart IoT System, industrial automation, dan fleet telemetry terpercaya dalam ekosistem Arsalynk.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  keywords: [
    "Tentang Kaluna Technology",
    "Who We Are Kaluna Technology",
    "Smart IoT System Indonesia",
    "Industrial Automation Ecosystem",
    "Arsalynk",
    "PT Sinergi Muda Arsa",
  ],
  alternates: { canonical: "/who-we-are" },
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
    url: "/who-we-are",
    siteName: "Kaluna Technology",
    title: `${pageTitle} | Kaluna Technology`,
    description,
    images: [{ url: "/seo/kaluna-og.jpg", width: 1200, height: 630, alt: "About Kaluna Technology - Smart IoT System" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Kaluna Technology`,
    description,
    images: ["/seo/kaluna-og.jpg"],
  },
};

export default function WhoWeAreLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const canonicalUrl = `${siteUrl}/who-we-are`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Who We Are", item: canonicalUrl },
        ],
      },
      {
        "@type": ["AboutPage", "WebPage"],
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Who We Are | Kaluna Technology",
        description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        mainEntity: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        inLanguage: "id-ID",
      },
    ],
  };

  return (
    <>
      <JsonLd id="who-we-are-schema" data={data} />
      {children}
    </>
  );
}
