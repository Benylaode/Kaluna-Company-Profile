import type { Metadata } from "next";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND, SITE_URL } from "@/src/lib/seo";

const pageTitle = "Contact Us";
const description =
  "Consult with Kaluna Technology engineers on Smart IoT Systems, MyBOS fleet telemetry, hardware integration, and industrial automation.";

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
  openGraph: {
    type: "website",
    url: "/contact",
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

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SectionPageJsonLd
        id="contact-schema"
        path="/contact"
        name={pageTitle}
        description={description}
        pageType="ContactPage"
        mainEntityId={`${SITE_URL}/#organization`}
      />
      {children}
    </>
  );
}
