import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import CTAW from "@/src/components/CTAW";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { getTeam } from "@/src/lib/actions";
import { BRAND, SITE_URL } from "@/src/lib/seo";
import { slugify } from "@/lib/seo/blog";

interface TeamMemberPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const team = await getTeam();
    return team.map((member) => ({ slug: slugify(member.full_name) }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: TeamMemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const team = await getTeam();
  const member = team.find((m) => slugify(m.full_name) === slug);

  if (!member) {
    return {
      title: "Team Member Not Found",
      robots: { index: false, follow: false },
    };
  }

  const path = `/who-we-are/${slug}`;
  const title = `${member.full_name} — ${member.position}`;
  const description = `${member.full_name} serves as ${member.position} at ${BRAND.name}, engineering Smart IoT Systems, industrial telemetry, and connected enterprise platforms.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "profile",
      url: path,
      siteName: BRAND.name,
      title: `${title} | ${BRAND.name}`,
      description,
      images: [
        {
          url: member.image_url || BRAND.heroImage.path,
          width: 800,
          height: 800,
          alt: member.full_name,
        },
      ],
    },
  };
}

export default async function TeamMemberProfilePage({
  params,
}: TeamMemberPageProps) {
  const { slug } = await params;
  const team = await getTeam();
  const member = team.find((m) => slugify(m.full_name) === slug);

  if (!member) {
    notFound();
  }

  const path = `/who-we-are/${slug}`;
  const canonicalUrl = `${SITE_URL}${path}`;
  const description = `${member.full_name} serves as ${member.position} at ${BRAND.name}, engineering Smart IoT Systems, industrial telemetry, and connected enterprise platforms.`;

  const personNode: Record<string, unknown> = {
    "@type": "Person",
    "@id": `${canonicalUrl}#person`,
    name: member.full_name,
    jobTitle: member.position,
    url: canonicalUrl,
    worksFor: { "@id": `${SITE_URL}/#organization` },
  };

  if (member.image_url) {
    personNode.image = member.image_url.startsWith("http")
      ? member.image_url
      : `${SITE_URL}${member.image_url.startsWith("/") ? "" : "/"}${member.image_url}`;
  }

  if (member.linkedin_url) {
    personNode.sameAs = [member.linkedin_url];
  }

  return (
    <main className="min-h-screen bg-white text-[#0E2A54] overflow-x-hidden">
      <SectionPageJsonLd
        id={`team-profile-schema-${slug}`}
        path={path}
        name={member.full_name}
        description={description}
        pageType="ProfilePage"
        breadcrumbs={[
          { name: "Who We Are", path: "/who-we-are" },
          { name: member.full_name, path },
        ]}
        mainEntityId={`${canonicalUrl}#person`}
        extraGraph={[personNode]}
      />
      <Navbar />

      <section className="pt-[116px] pb-16 md:pt-[140px] md:pb-24">
        <div className="kaluna-container max-w-4xl">
          <Link
            href="/who-we-are"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E88E5] hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Who We Are</span>
          </Link>

          <div className="flex flex-col sm:flex-row items-start gap-8 rounded-3xl border border-gray-100 bg-[#F8FBFF] p-8 sm:p-10">
            {member.image_url && (
              <div className="relative h-32 w-32 sm:h-40 sm:w-40 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm">
                <Image
                  src={member.image_url}
                  alt={member.full_name}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <div className="flex-1">
              <span className="inline-block rounded-full bg-[#EAF3FF] px-3.5 py-1 text-xs font-semibold text-[#1E88E5] mb-3">
                {BRAND.name} Leadership &amp; Engineering
              </span>
              <h1 className="text-[28px] sm:text-[36px] font-semibold text-[#0E2A54] leading-tight">
                {member.full_name}
              </h1>
              <p className="mt-1.5 text-base sm:text-lg font-medium text-[#299EED]">
                {member.position}
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4B5563]">
                {description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {member.linkedin_url && (
                  <a
                    href={member.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E2A54] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1B4A8B]"
                  >
                    <FaLinkedinIn className="w-4 h-4" />
                    <span>LinkedIn Profile</span>
                  </a>
                )}
                <Link
                  href="/works"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E88E5] hover:underline"
                >
                  <span>Explore Our Works</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTAW />
      <Footer />
    </main>
  );
}
