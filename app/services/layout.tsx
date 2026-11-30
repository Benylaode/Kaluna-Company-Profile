import type { Metadata } from "next";
import JsonLd from "../../src/components/JsonLd";

const siteUrl = "https://www.kalunatechnology.com";
const pageTitle = "Our Services – Smart IoT System & Industrial Automation";
const description =
  "Kaluna Technology menyediakan layanan Smart IoT System komprehensif, otomasi industri, fleet telemetry, dan integrasi hardware edge computing untuk perusahaan modern.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  keywords: [
    "Layanan Smart IoT System",
    "Industrial Automation Indonesia",
    "Fleet Telemetry Services",
    "Edge Computing Integration",
    "Kaluna Technology Services",
  ],
  alternates: { canonical: "/services" },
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
    url: "/services",
    siteName: "Kaluna Technology",
    title: `${pageTitle} | Kaluna Technology`,
    description,
    images: [{ url: "/seo/kaluna-og.jpg", width: 1200, height: 630, alt: "Kaluna Technology Smart IoT Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | Kaluna Technology`,
    description,
    images: ["/seo/kaluna-og.jpg"],
  },
};

export default function ServiceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const canonicalUrl = `${siteUrl}/services`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Our Services", item: canonicalUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Our Services | Kaluna Technology",
        description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        inLanguage: "id-ID",
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: "Smart IoT System & Industrial Automation",
        description,
        serviceType: "Smart IoT System, Fleet Telemetry & Industrial Automation",
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: { "@type": "Country", name: "Indonesia" },
        url: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd id="services-schema" data={data} />
      {children}
    </>
  );
}
