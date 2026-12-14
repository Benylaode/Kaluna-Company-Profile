import type { Metadata } from "next";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND } from "@/src/lib/seo";

const pageTitle = "Our Works";
const description =
  "Explore Smart IoT System case studies, MyBOS fleet telemetry deployments, and industrial automation projects built by Kaluna Technology.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  keywords: [
    "Portofolio Smart IoT",
    "MyBOS IoT Case Study",
    "Fleet Telemetry Portfolio",
    "Industrial Automation Projects",
    "Kaluna Technology Works",
  ],
  alternates: { canonical: "/works" },
  openGraph: {
    type: "website",
    url: "/works",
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

export default function WorksLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SectionPageJsonLd
        id="works-schema"
        path="/works"
        name={pageTitle}
        description={description}
        pageType="CollectionPage"
      />
      {children}
    </>
  );
}
