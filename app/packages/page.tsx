import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import CTA from "@/src/components/CTA";
import ServicePackageCard, {
  type PackageCardData,
} from "@/src/components/ServicePackageCard";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND, SITE_URL } from "@/src/lib/seo";

const pageTitle = "Packages";
const description =
  "Transparent Smart IoT deployment packages, MyBOS fleet telemetry pricing tiers, and custom edge hardware integration plans for enterprises.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  keywords: [
    "Smart IoT Packages",
    "IoT Pricing Indonesia",
    "MyBOS Fleet Telemetry Package",
    "Industrial Automation Pricing",
    "Kaluna Technology Packages",
  ],
  alternates: { canonical: "/packages" },
  openGraph: {
    type: "website",
    url: "/packages",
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

const PACKAGES: PackageCardData[] = [
  {
    name: "Starter Telemetry",
    price: "Rp 18.500.000",
    desc: "Ideal for pilot deployments connecting up to 10 field sensors or fleet units into a unified real-time cloud dashboard.",
    renewal: "Managed MQTT Cloud & Support: Rp 1.500.000 / month",
    buttonLabel: "Consult Starter Plan",
    features: [
      "Up to 10 industrial sensor nodes or GPS telemetry units",
      "Real-time MQTT ingestion & cloud time-series storage",
      "Role-based web command dashboard & mobile alerts",
      "WhatsApp & email threshold anomaly notifications",
      "99.5% telemetry uptime SLA & remote diagnostics",
    ],
  },
  {
    name: "Enterprise MyBOS",
    price: "Rp 48.000.000",
    desc: "Full-scale Smart IoT & fleet telemetry suite engineered for multi-branch logistics, cold-chain, and facility operations.",
    isPopular: true,
    popularLabel: "Most Popular",
    renewal: "Managed Cloud, FOTA & 24/7 NOC: Custom SLA",
    buttonLabel: "Deploy Enterprise Plan",
    features: [
      "Up to 50 connected assets, PLCs, or commercial vehicles",
      "CAN-bus diagnostics, fuel monitoring & digital e-POD",
      "Edge gateway store-and-forward zero-packet-loss buffer",
      "Bi-directional ERP / WMS REST & Webhook API sync",
      "Dedicated onboarding, field calibration & 24/7 monitoring",
    ],
  },
  {
    name: "Custom Industrial",
    price: "Custom",
    desc: "Bespoke hardware prototyping, custom PCB/firmware engineering, and on-premise or hybrid edge cloud architecture.",
    renewal: "Dedicated Engineering Retainer & Hardware Warranty",
    buttonLabel: "Request Architecture",
    features: [
      "Unlimited sensor nodes, PLC bridges & plant facilities",
      "Custom microcontroller firmware & opto-isolated PCB design",
      "On-premise or private VPC MQTT broker deployment",
      "Predictive maintenance ML models & SCADA integration",
      "Full source-code & hardware schematic ownership options",
    ],
  },
];

export default function PackagesPage() {
  const offerCatalogNode = {
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/packages#catalog`,
    name: "Kaluna Technology Smart IoT Packages",
    itemListElement: PACKAGES.map((pkg, idx) => ({
      "@type": "Offer",
      position: idx + 1,
      name: pkg.name,
      description: pkg.desc,
      url: `${SITE_URL}/packages`,
      offeredBy: { "@id": `${SITE_URL}/#organization` },
    })),
  };

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#0E2A54] overflow-x-hidden">
      <SectionPageJsonLd
        id="packages-schema"
        path="/packages"
        name={pageTitle}
        description={description}
        pageType="CollectionPage"
        mainEntityId={`${SITE_URL}/packages#catalog`}
        extraGraph={[offerCatalogNode]}
      />
      <Navbar />

      {/* Header */}
      <section className="w-full bg-white pt-[112px] pb-12 md:pt-[132px] md:pb-16 border-b border-gray-100">
        <div className="kaluna-container">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-3.5 w-[2.5px] rounded-full bg-[#299EED]" />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0E2A54]">
                Deployment Tiers &amp; Pricing
              </span>
            </div>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0E2A54]">
              Packages
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4B5563]">
              Choose a structured Smart IoT System deployment tier—from rapid
              pilot validation to full-scale industrial automation and MyBOS
              fleet telemetry.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-[#1E88E5] hover:underline"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/works"
                className="inline-flex items-center gap-1.5 text-[#0E2A54] hover:text-[#1E88E5] hover:underline"
              >
                <span>View Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-14 md:py-20 bg-[#0E2A54]">
        <div className="kaluna-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch justify-items-center">
            {PACKAGES.map((pkg, idx) => (
              <ServicePackageCard key={pkg.name} pkg={pkg} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Included in Every Deployment */}
      <section className="py-14 md:py-20 bg-white">
        <div className="kaluna-container">
          <div className="max-w-2xl mb-10">
            <h2 className="text-[26px] sm:text-[32px] font-semibold text-[#0E2A54]">
              Included in Every Kaluna Architecture
            </h2>
            <p className="mt-3 text-[#4B5563] text-sm sm:text-base">
              Every package is engineered on our battle-tested telemetry core
              with enterprise security and transparent documentation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "End-to-End TLS Encryption",
                desc: "Mutual-TLS device certificates and encrypted MQTT payloads protect field-to-cloud data streams.",
              },
              {
                title: "Zero Vendor Lock-In APIs",
                desc: "Clean REST and Webhook endpoints allow seamless integration with SAP, Odoo, or custom ERPs.",
              },
              {
                title: "Field Commissioning & Training",
                desc: "On-site sensor calibration, gateway mounting, and operator onboarding led by our engineers.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-[#F8FBFF] p-6"
              >
                <CheckCircle2 className="w-6 h-6 text-[#299EED] mb-3" />
                <h3 className="text-lg font-semibold text-[#0E2A54]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
