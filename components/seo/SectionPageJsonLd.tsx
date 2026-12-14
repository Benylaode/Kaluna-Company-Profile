import JsonLd from "./JsonLd";
import {
  BRAND,
  SITE_URL,
  buildBreadcrumbJsonLd,
  type BreadcrumbItem,
} from "@/src/lib/seo";

export type SectionPageType =
  | "WebPage"
  | "ItemPage"
  | "CollectionPage"
  | "AboutPage"
  | "ContactPage"
  | "ProfilePage";

export interface SectionPageJsonLdProps {
  id: string;
  /** Canonical path starting with "/", e.g. "/services" or "/works/myboss-iot-system" */
  path: string;
  /** Consistent page title / name matching H1 and metadata */
  name: string;
  description: string;
  /** Specific schema.org WebPage subtype */
  pageType?: SectionPageType;
  /** Breadcrumb trail after Home (Home is prepended automatically) */
  breadcrumbs?: BreadcrumbItem[];
  /** Optional primary entity @id or additional @graph nodes */
  mainEntityId?: string;
  extraGraph?: Record<string, unknown>[];
}

export default function SectionPageJsonLd({
  id,
  path,
  name,
  description,
  pageType = "WebPage",
  breadcrumbs,
  mainEntityId,
  extraGraph = [],
}: SectionPageJsonLdProps) {
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const breadcrumbItems: BreadcrumbItem[] = breadcrumbs ?? [
    { name, path },
  ];
  const breadcrumb = buildBreadcrumbJsonLd(breadcrumbItems);

  const webPageType =
    pageType === "WebPage" ? "WebPage" : [pageType, "WebPage"];

  const webPageNode: Record<string, unknown> = {
    "@type": webPageType,
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: `${name} | ${BRAND.name}`,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
    inLanguage: "en-US",
  };

  if (mainEntityId) {
    webPageNode.mainEntity = { "@id": mainEntityId };
  }

  return (
    <JsonLd
      id={id}
      data={{
        "@context": "https://schema.org",
        "@graph": [breadcrumb, webPageNode, ...extraGraph],
      }}
    />
  );
}
