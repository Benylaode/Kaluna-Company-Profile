import type { Metadata } from "next";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND, SITE_URL } from "@/src/lib/seo";

const pageTitle = "Who We Are";
const description =
  "Meet Kaluna Technology, our embedded engineering team, company vision, and our role within the Arsalynk enterprise ecosystem.";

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
  openGraph: {
    type: "website",
    url: "/who-we-are",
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

export default function WhoWeAreLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SectionPageJsonLd
        id="who-we-are-schema"
        path="/who-we-are"
        name={pageTitle}
        description={description}
        pageType="AboutPage"
        mainEntityId={`${SITE_URL}/#organization`}
      />
      {children}
    </>
  );
}
