import { BRAND, SITE_URL } from "@/lib/seo/brand";

export { BRAND, SITE_URL };
export const SITE_NAME = BRAND.name;
export const SITE_TAGLINE = BRAND.tagline;
export const SITE_DESCRIPTION = BRAND.description;

/**
 * Core 6-Pack Sitelinks Navigation for Kaluna Technology (Google SERP Sitelinks).
 * Descriptions are strictly 110-140 characters for optimal 2-line SERP snippets.
 */
export const SITE_NAVIGATION_ITEMS = [
  {
    name: "Our Works",
    href: "/works",
    description:
      "Explore Smart IoT System case studies, MyBOS fleet telemetry deployments, and industrial automation projects built by Kaluna Technology.",
  },
  {
    name: "Our Services",
    href: "/services",
    description:
      "Enterprise Smart IoT System architecture, industrial automation, fleet telemetry, and edge computing hardware integration services.",
  },
  {
    name: "Packages",
    href: "/packages",
    description:
      "Transparent Smart IoT deployment packages, fleet telemetry pricing tiers, and custom edge hardware integration plans for enterprises.",
  },
  {
    name: "Blog",
    href: "/blog",
    description:
      "Read technical insights, architecture guides, and industry playbooks on Smart IoT, MQTT telemetry, and industrial edge computing.",
  },
  {
    name: "Who We Are",
    href: "/who-we-are",
    description:
      "Meet Kaluna Technology, our embedded engineering team, company vision, and our role within the Arsalynk enterprise ecosystem.",
  },
  {
    name: "Contact Us",
    href: "/contact",
    description:
      "Consult with Kaluna Technology engineers on Smart IoT Systems, MyBOS fleet telemetry, hardware integration, and industrial automation.",
  },
] as const;

export type BreadcrumbItem = {
  name: string;
  /** Path relative to the site root, e.g. "/works". Use "/" for home. */
  path: string;
};

/** Builds a schema.org BreadcrumbList. Home is always prepended unless already first. */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const hasHome = items[0]?.path === "/";
  const all: BreadcrumbItem[] = hasHome
    ? items
    : [{ name: "Home", path: "/" }, ...items];
  const lastPath = all[all.length - 1]?.path ?? "/";
  const baseUrl = `${SITE_URL}${lastPath === "/" ? "" : lastPath}`;

  return {
    "@type": "BreadcrumbList",
    "@id": `${baseUrl}#breadcrumb`,
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/**
 * Top-level SiteNavigationElement entities in @graph (never wrapped in ItemList
 * without ListItem) to guide Googlebot 6-Pack Sitelinks generation.
 */
export function buildSiteNavigationElementJsonLd() {
  return SITE_NAVIGATION_ITEMS.map((item) => ({
    "@type": "SiteNavigationElement",
    "@id": `${SITE_URL}${item.href}#navigation`,
    name: item.name,
    url: `${SITE_URL}${item.href}`,
    description: item.description,
  }));
}

/**
 * Root Organization, Corporation & LocalBusiness entity with stable @id.
 */
export function buildOrganizationJsonLd() {
  return {
    "@type": ["Organization", "Corporation", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: BRAND.name,
    legalName: BRAND.legalName,
    alternateName: [...BRAND.alternateNames],
    url: `${SITE_URL}/`,
    foundingDate: BRAND.foundingDate,
    founder: {
      "@type": "Organization",
      name: BRAND.founder.name,
      url: BRAND.founder.url,
    },
    image: BRAND.heroImage.url,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: BRAND.logo.url,
      contentUrl: BRAND.logo.url,
      width: BRAND.logo.width,
      height: BRAND.logo.height,
      caption: BRAND.name,
    },
    description: BRAND.description,
    email: BRAND.email,
    telephone: BRAND.phone,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BRAND.phone,
        email: BRAND.email,
        contactType: "sales",
        areaServed: "ID",
        availableLanguage: ["Indonesian", "English"],
      },
    ],
    parentOrganization: {
      "@type": "Organization",
      "@id": BRAND.parentOrganization.id,
      name: BRAND.parentOrganization.name,
      legalName: BRAND.parentOrganization.legalName,
      url: BRAND.parentOrganization.url,
    },
    areaServed: BRAND.areaServed.map((area) => ({
      "@type": area.type,
      name: area.name,
    })),
    sameAs: [...BRAND.sameAs],
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.address.streetAddress,
      addressLocality: BRAND.address.addressLocality,
      addressRegion: BRAND.address.addressRegion,
      postalCode: BRAND.address.postalCode,
      addressCountry: BRAND.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BRAND.geo.latitude,
      longitude: BRAND.geo.longitude,
    },
    hasMap: BRAND.hasMap,
    knowsAbout: [...BRAND.knowsAbout],
    serviceType: [...BRAND.serviceTypes],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kaluna Technology Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/#service-smart-iot`,
            name: "Smart IoT System Architecture",
            url: `${SITE_URL}/services`,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/#service-fleet-telemetry`,
            name: "Connected Asset & Fleet Telemetry (MyBOS)",
            url: `${SITE_URL}/services`,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/#service-industrial-automation`,
            name: "Industrial Automation & Edge Computing",
            url: `${SITE_URL}/services`,
            provider: { "@id": `${SITE_URL}/#organization` },
          },
        },
      ],
    },
  };
}

/**
 * Root WebSite schema linked to #organization and mapping all 6 pillar pages via hasPart.
 * SearchAction is intentionally omitted as there is no public ?q= search route.
 */
export function buildWebSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BRAND.name,
    alternateName: [...BRAND.alternateNames],
    description: BRAND.description,
    inLanguage: "en-US",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    hasPart: SITE_NAVIGATION_ITEMS.map((item) => ({
      "@type": "WebPage",
      "@id": `${SITE_URL}${item.href}#webpage`,
      name: item.name,
      url: `${SITE_URL}${item.href}`,
      description: item.description,
    })),
  };
}
