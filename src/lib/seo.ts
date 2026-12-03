export const SITE_URL = "https://www.kalunatechnology.com";
export const SITE_NAME = "Kaluna Technology";
export const SITE_TAGLINE = "Smart IoT System & Industrial Telemetry Solutions";
export const SITE_DESCRIPTION =
  "Kaluna Technology menghadirkan layanan Smart IoT System komprehensif, otomasi industri, fleet telemetry, dan manajemen sensor real-time untuk perusahaan modern di Indonesia.";

/**
 * Pilar Utama Navigasi Sitelinks Kaluna Technology (Google SERP Sitelinks).
 * Deskripsi ditulis ringkas (110–140 karakter) agar Google dapat menampilkannya
 * secara utuh sebagai snippet 2-baris di bawah judul sitelink tanpa terpotong (...).
 */
export const SITE_NAVIGATION_ITEMS = [
  {
    name: "Our Works",
    href: "/works",
    description:
      "Eksplorasi portofolio proyek, studi kasus Smart IoT System, implementasi fleet telemetry MyBOS, dan otomasi industri Kaluna Technology.",
  },
  {
    name: "Our Services",
    href: "/services",
    description:
      "Layanan Smart IoT System komprehensif, otomasi industri, fleet telemetry, dan integrasi hardware edge computing untuk perusahaan modern.",
  },
  {
    name: "Who We Are",
    href: "/who-we-are",
    description:
      "Mengenal profil Kaluna Technology, visi, tim embedded engineering, serta peran kami dalam ekosistem teknologi enterprise Arsalynk.",
  },
  {
    name: "Contact Us",
    href: "/contact",
    description:
      "Konsultasikan kebutuhan Smart IoT System, fleet telemetry, penawaran harga, dan proyek otomasi industri bersama tim ahli Kaluna Technology.",
  },
] as const;

export type BreadcrumbItem = {
  name: string;
  /** Path relative to the site root, e.g. "/works". Use "/" for home. */
  path: string;
};

/** Builds a schema.org BreadcrumbList. Home is always prepended. */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const all: BreadcrumbItem[] = [{ name: "Home", path: "/" }, ...items];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}#breadcrumb`,
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/**
 * Membangun Schema SiteNavigationElement sebagai entitas top-level di @graph
 * untuk memandu Googlebot membentuk tampilan Sitelinks secara terstruktur.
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
 * Membangun Schema Organization & Corporation root entity dengan stable @id.
 */
export function buildOrganizationJsonLd() {
  return {
    "@type": ["Organization", "Corporation"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: "PT Sinergi Muda Arsa",
    alternateName: ["Kaluna Tech", "kalunatechnology.com", "Kaluna"],
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/seo/kaluna-og.jpg`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/seo/kaluna-logo-square.png`,
      contentUrl: `${SITE_URL}/seo/kaluna-logo-square.png`,
      width: 512,
      height: 512,
      caption: SITE_NAME,
    },
    description: SITE_DESCRIPTION,
    email: "corporate@kalunatechnology.com",
    telephone: "+62-823-4293-9843",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+62-823-4293-9843",
        email: "corporate@kalunatechnology.com",
        contactType: "sales",
        areaServed: "ID",
        availableLanguage: ["Indonesian", "English"],
      },
    ],
    parentOrganization: {
      "@type": "Organization",
      "@id": "https://www.arsalynk.com/#organization",
      name: "Arsalynk",
      legalName: "PT Sinergi Muda Arsa",
      url: "https://www.arsalynk.com/",
    },
    areaServed: [
      {
        "@type": "Country",
        name: "Indonesia",
      },
    ],
    sameAs: [
      "https://www.instagram.com/kalunatechnology/",
      "https://www.linkedin.com/company/kalunatechnology/",
      "https://www.youtube.com/channel/UCovhihQGMo4m6IkkyUbU3bQ",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Menara Rajawali, 26th Floor, Jl. DR. Ide Anak Agung Gde Agung",
      addressLocality: "Jakarta Selatan",
      addressRegion: "DKI Jakarta",
      postalCode: "12950",
      addressCountry: "ID",
    },
    knowsAbout: [
      "Smart IoT Systems",
      "Connected Operational IoT Ecosystem",
      "Fleet Telemetry and Asset Tracking",
      "Industrial Automation & Edge Computing",
      "Smart Facility & Energy Management",
      "Enterprise System Integration",
      "Low-Latency MQTT Streaming",
      "Time-Series Telemetry Analytics",
    ],
    serviceType: [
      "Smart IoT System Architecture",
      "Connected Asset & Fleet Telemetry",
      "Industrial Automation & Edge Computing",
      "Smart Facility & Energy Management",
      "Real-Time Sensor & MQTT Telemetry",
    ],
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
 * Membangun Schema WebSite lengkap dengan publisher dan deklarasi hasPart sitelinks.
 */
export function buildWebSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: ["Kaluna Tech", "kalunatechnology.com", "Kaluna"],
    description: SITE_DESCRIPTION,
    inLanguage: "id-ID",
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
