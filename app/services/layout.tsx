import type { Metadata } from "next";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND, SITE_URL } from "@/src/lib/seo";

const pageTitle = "Our Services";
const description =
  "Enterprise Smart IoT System architecture, industrial automation, fleet telemetry, and edge computing hardware integration services.";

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
  openGraph: {
    type: "website",
    url: "/services",
    siteName: BRAND.name,
    title: `${pageTitle} | ${BRAND.name}`,
    description,
    images: [
      {
        url: BRAND.heroImage.path,
        width: BRAND.heroImage.width,
        height: BRAND.heroImage.height,
        alt: `${BRAND.name} - ${pageTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${BRAND.name}`,
    description,
    images: [BRAND.heroImage.path],
  },
};

export default function ServiceLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const canonicalUrl = `${SITE_URL}/services`;
  const serviceNode = {
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: "Smart IoT System & Industrial Automation",
    description,
    serviceType: "Smart IoT System, Fleet Telemetry & Industrial Automation",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Indonesia" },
    url: canonicalUrl,
  };

  return (
    <>
      <SectionPageJsonLd
        id="services-schema"
        path="/services"
        name={pageTitle}
        description={description}
        pageType="CollectionPage"
        mainEntityId={`${canonicalUrl}#service`}
        extraGraph={[serviceNode]}
      />
      {children}
    </>
  );
}
