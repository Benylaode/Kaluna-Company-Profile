import type { Metadata } from "next";
import JsonLd from "../../src/components/JsonLd";

const siteUrl = "https://www.kalunatechnology.com";
const pageTitle = "Contact Us – Smart IoT & Automation Consultation";
const description =
  "Contact Kaluna Technology for Smart IoT System consulting, fleet telemetry, industrial automation, and enterprise hardware integration.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  keywords: [
    "Kontak Kaluna Technology",
    "Konsultasi Smart IoT Indonesia",
    "Penawaran Fleet Telemetry",
    "Industrial Automation Jakarta",
  ],
  alternates: { canonical: "/contact" },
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
    url: "/contact",
    siteName: "Kaluna Technology",
    title: `${pageTitle} | Kaluna Technology`,
    description,
    images: [{ url: "/seo/kaluna-og.jpg", width: 1200, height: 630, alt: "Contact Kaluna Technology - Smart IoT Consultation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Kaluna Technology`,
    description,
    images: ["/seo/kaluna-og.jpg"],
  },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const canonicalUrl = `${siteUrl}/contact`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Contact Us", item: canonicalUrl },
        ],
      },
      {
        "@type": ["ContactPage", "WebPage"],
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Contact Us | Kaluna Technology",
        description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        mainEntity: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <>
      <JsonLd id="contact-schema" data={data} />
      {children}
    </>
  );
}
