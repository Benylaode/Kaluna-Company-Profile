export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
    slug?: string;
  };
  coverImage: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedServiceHref: string;
  relatedWorkHref: string;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "smart-iot-system-architecture-enterprise-guide",
    title: "Smart IoT System Architecture for Modern Enterprises",
    excerpt:
      "How to design resilient sensor-to-cloud IoT architectures using MQTT brokers, edge gateways, and real-time ERP integration without single points of failure.",
    category: "IoT Architecture",
    tags: ["smart-iot", "mqtt", "edge-computing", "enterprise-erp"],
    publishedAt: "2026-09-10T08:00:00+07:00",
    updatedAt: "2026-11-15T09:00:00+07:00",
    readingTime: "6 min read",
    author: {
      name: "Kaluna Engineering Team",
      role: "IoT Systems Architecture",
    },
    coverImage: "/image/projects/myboss-iot-system/1.webp",
    sections: [
      {
        heading: "Why Off-the-Shelf Sensors Fail at Enterprise Scale",
        paragraphs: [
          "Many industrial deployments stall after pilot phase because generic plug-and-play sensors rely on closed vendor clouds, inconsistent firmware, and polling-based APIs that cannot keep up with mission-critical operations.",
          "An enterprise Smart IoT System separates field acquisition from business logic through hardened edge gateways, local store-and-forward buffering, and deterministic MQTT telemetry pipelines.",
        ],
      },
      {
        heading: "Four-Layer Telemetry & Control Stack",
        paragraphs: [
          "At Kaluna Technology, our production deployments follow four decoupled layers: physical transducers (Modbus RTU/TCP, CAN-bus, analog 4-20mA), industrial edge gateways, low-latency TLS MQTT ingestion, and time-series ERP synchronization.",
          "This separation ensures zero packet loss during cellular dead zones and allows leadership to act on unified operational dashboards in real time.",
        ],
      },
    ],
    relatedServiceHref: "/services",
    relatedWorkHref: "/works/myboss-iot-system",
  },
  {
    slug: "mybos-fleet-telemetry-fuel-efficiency-playbook",
    title: "MyBOS Fleet Telemetry: Cutting Fuel Waste by 22% with Live Diagnostics",
    excerpt:
      "A technical breakdown of how continuous GPS positioning, CAN-bus engine telemetry, and automated anomaly alerts eliminate fuel theft and idle waste.",
    category: "Fleet Telemetry",
    tags: ["fleet-telemetry", "mybos", "smart-iot", "logistics"],
    publishedAt: "2026-10-02T08:00:00+07:00",
    updatedAt: "2026-11-20T10:30:00+07:00",
    readingTime: "5 min read",
    author: {
      name: "Kaluna Engineering Team",
      role: "Fleet Telemetry Division",
    },
    coverImage: "/image/iot/mybos-fleet-tracking.svg",
    sections: [
      {
        heading: "Beyond Basic GPS Dot-on-a-Map Tracking",
        paragraphs: [
          "Traditional GPS trackers only report coordinates every few minutes, leaving dispatchers blind to sudden fuel drops, harsh braking, PTO misuse, and engine overheating.",
          "MyBOS Fleet Telemetry pairs high-frequency satellite positioning with direct OBD-II/J1939 CAN-bus diagnostics and ultrasonic fuel level sensors.",
        ],
      },
      {
        heading: "Automated Dispatch & Digital e-POD",
        paragraphs: [
          "When telemetry streams connect directly to your ERP dispatch queue, route deviations trigger instant webhook alerts and drivers complete digital proof-of-delivery (e-POD) on arrival.",
          "Across commercial fleets in Indonesia, this closed-loop workflow reduces fuel expenditure by an average of 22% while increasing on-time delivery compliance.",
        ],
      },
    ],
    relatedServiceHref: "/services",
    relatedWorkHref: "/works/myboss-logistics-fleet-management",
  },
  {
    slug: "industrial-edge-computing-plc-integration",
    title: "Industrial Automation & Edge Computing: Bridging Legacy PLCs to the Cloud",
    excerpt:
      "Practical patterns for retrofitting factory PLCs with opto-isolated edge gateways, sub-second vibration monitoring, and predictive maintenance triggers.",
    category: "Industrial Automation",
    tags: ["edge-computing", "industrial-automation", "plc", "predictive-maintenance"],
    publishedAt: "2026-10-24T08:00:00+07:00",
    updatedAt: "2026-12-01T11:00:00+07:00",
    readingTime: "7 min read",
    author: {
      name: "Kaluna Engineering Team",
      role: "Industrial Edge & Hardware",
    },
    coverImage: "/image/iot/scalable-systems-iot.webp",
    sections: [
      {
        heading: "Zero-Downtime Retrofitting for Legacy Machinery",
        paragraphs: [
          "Replacing functioning factory machinery solely for digital visibility is rarely economical. Non-invasive current transformers, thermal probes, and Modbus/OPC-UA edge bridges capture machine health without halting production.",
          "Local edge filtering aggregates high-frequency vibration samples on-device, transmitting only actionable anomaly events and periodic rollups upstream.",
        ],
      },
      {
        heading: "Preventing Unplanned Line Stoppages",
        paragraphs: [
          "By correlating motor amperage spikes with bearing temperature trends, plant engineers receive maintenance alerts days before catastrophic failure.",
          "Combined with automated work-order creation in your central ERP, maintenance teams shift from reactive firefighting to scheduled precision.",
        ],
      },
    ],
    relatedServiceHref: "/services",
    relatedWorkHref: "/works/industrial-automation-edge",
  },
  {
    slug: "smart-facility-energy-management-kpis",
    title: "Smart Facility & Energy Management: Sub-Metering KPIs That Lower OpEx",
    excerpt:
      "How commercial buildings and industrial plants use real-time power quality sub-metering and HVAC automation to cut peak-demand penalties.",
    category: "Energy & Facility",
    tags: ["smart-facility", "energy-management", "smart-iot", "mqtt"],
    publishedAt: "2026-11-08T08:00:00+07:00",
    updatedAt: "2026-12-05T14:00:00+07:00",
    readingTime: "5 min read",
    author: {
      name: "Kaluna Engineering Team",
      role: "Smart Facility Solutions",
    },
    coverImage: "/image/iot/smart-facility-energy.svg",
    sections: [
      {
        heading: "Granular Visibility Across Every Distribution Panel",
        paragraphs: [
          "Monthly utility bills only tell you how much you spent—never which chiller, compressor, or production shift caused a peak-demand surcharge.",
          "Kaluna's Smart Facility telemetry installs non-intrusive three-phase power meters across sub-panels, streaming kW, power factor, and harmonic distortion every 5 seconds.",
        ],
      },
      {
        heading: "Closed-Loop HVAC and Lighting Schedules",
        paragraphs: [
          "Occupancy, ambient temperature, and CO2 sensors automatically modulate HVAC fan speeds and zone lighting, cutting wasted baseline consumption during off-peak hours.",
          "Facility managers gain an auditable ESG energy ledger ready for corporate sustainability reporting.",
        ],
      },
    ],
    relatedServiceHref: "/services",
    relatedWorkHref: "/works/smart-facility-energy",
  },
];

export function getAllBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllBlogTags(): string[] {
  const tags = new Set<string>();
  for (const post of BLOG_POSTS) {
    for (const tag of post.tags) {
      tags.add(tag);
    }
  }
  return Array.from(tags).sort();
}

export function getBlogPostsByTag(tag: string): BlogPost[] {
  const normalized = tag.toLowerCase();
  return getAllBlogPosts().filter((post) =>
    post.tags.some((t) => t.toLowerCase() === normalized)
  );
}
