/**
 * Single Source of Truth for Kaluna Technology's Entity-First Brand Identity.
 * All metadata, JSON-LD Knowledge Graph nodes, sitemaps, and canonical URLs
 * derive from this file.
 */

const PRODUCTION_CANONICAL_URL = "https://www.kalunatechnology.com";

/**
 * Resolves the canonical site URL while strictly blocking Vercel preview
 * subdomains (`*.vercel.app`) or localhost from ever leaking into canonicals.
 */
function resolveCanonicalSiteUrl(): string {
  const candidate =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || PRODUCTION_CANONICAL_URL;

  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.toLowerCase();
    if (
      host.endsWith(".vercel.app") ||
      host === "localhost" ||
      host === "127.0.0.1"
    ) {
      return PRODUCTION_CANONICAL_URL;
    }
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return PRODUCTION_CANONICAL_URL;
  }
}

export const SITE_URL = resolveCanonicalSiteUrl();

export const BRAND = {
  siteUrl: SITE_URL,
  name: "Kaluna Technology",
  legalName: "PT Sinergi Muda Arsa",
  tagline: "Smart IoT System & Industrial Telemetry Solutions",
  description:
    "Kaluna Technology delivers comprehensive Smart IoT Systems, industrial automation, fleet telemetry, and real-time sensor management for modern enterprises.",
  alternateNames: [
    "Kaluna Tech",
    "kalunatechnology.com",
    "Kaluna",
    "Kaluna IoT",
  ],
  foundingDate: "2022-01-01",
  founder: {
    name: "PT Sinergi Muda Arsa",
    url: "https://www.arsalynk.com/",
  },
  parentOrganization: {
    id: "https://www.arsalynk.com/#organization",
    name: "Arsalynk",
    legalName: "PT Sinergi Muda Arsa",
    url: "https://www.arsalynk.com/",
  },
  areaServed: [
    { name: "Indonesia", type: "Country" as const },
    { name: "Southeast Asia", type: "Place" as const },
  ],
  phone: "+62-823-4293-9843",
  email: "corporate@kalunatechnology.com",
  address: {
    streetAddress:
      "Menara Rajawali, 26th Floor, Jl. DR. Ide Anak Agung Gde Agung",
    addressLocality: "Jakarta Selatan",
    addressRegion: "DKI Jakarta",
    postalCode: "12950",
    addressCountry: "ID",
  },
  geo: {
    latitude: -6.229728,
    longitude: 106.826668,
  },
  hasMap:
    "https://maps.google.com/maps?q=Menara+Rajawali,+Jl.+DR.+Ide+Anak+Agung+Gde+Agung,+Jakarta+Selatan",
  logo: {
    url: `${SITE_URL}/seo/kaluna-logo-square.png`,
    path: "/seo/kaluna-logo-square.png",
    width: 512,
    height: 512,
  },
  favicon: {
    ico: "/favicon.ico",
    svg: "/icon.svg",
    png48: "/favicon-48x48.png",
    png96: "/favicon-96x96.png",
    png192: "/favicon-192x192.png",
    apple: "/apple-icon.png",
  },
  heroImage: {
    url: `${SITE_URL}/seo/kaluna-og.jpg`,
    path: "/seo/kaluna-og.jpg",
    width: 1200,
    height: 630,
    alt: "Kaluna Technology - Smart IoT System & Industrial Telemetry Solutions",
  },
  sameAs: [
    "https://www.instagram.com/kalunatechnology/",
    "https://www.linkedin.com/company/kalunatechnology/",
    "https://www.youtube.com/channel/UCovhihQGMo4m6IkkyUbU3bQ",
    "https://x.com/arsalynk",
  ],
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
  serviceTypes: [
    "Smart IoT System Architecture",
    "Connected Asset & Fleet Telemetry",
    "Industrial Automation & Edge Computing",
    "Smart Facility & Energy Management",
    "Real-Time Sensor & MQTT Telemetry",
  ],
} as const;
