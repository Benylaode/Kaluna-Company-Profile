import type { Metadata } from 'next';
import Navbar from '../src/components/Navbar';
import Hero from '../src/components/Hero';
import Footer from '../src/components/Footer';
import HashScroll from '../src/components/HashScroll';
import ScrollReveal from '../src/components/ScrollReveal';

import ProjectCarousel from '../src/components/ProjectCarousel';
import OurServices from '../src/components/OurServices';
import WhyKaluna from '../src/components/WhyKaluna';
import OurWorks from '../src/components/OurWorks';
import Clients from '../src/components/Client';
import Deliver from '../src/components/Deliver';
import CTA from '../src/components/CTA';

import { getWorks, getTestimonials } from '../src/lib/actions';
import JsonLd from '../src/components/JsonLd';
import {
  BRAND,
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
} from '../src/lib/seo';

const homeTitle = `${BRAND.name} | ${BRAND.tagline}`;

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: BRAND.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    url: '/',
    siteName: BRAND.name,
    title: homeTitle,
    description: BRAND.description,
    images: [
      {
        url: BRAND.heroImage.path,
        width: BRAND.heroImage.width,
        height: BRAND.heroImage.height,
        alt: BRAND.heroImage.alt,
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: homeTitle,
    description: BRAND.description,
    images: [BRAND.heroImage.path],
  },
};

export default async function Home() {
  const worksData = await getWorks();
  const testimonialsData = await getTestimonials();

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      <JsonLd
        id="home-webpage-schema"
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              "@id": `${SITE_URL}/#breadcrumb`,
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              ],
            },
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              name: `${SITE_NAME} — ${SITE_TAGLINE}`,
              description: SITE_DESCRIPTION,
              url: `${SITE_URL}/`,
              isPartOf: {
                "@id": `${SITE_URL}/#website`,
              },
              about: {
                "@id": `${SITE_URL}/#organization`,
              },
              mainEntity: {
                "@id": `${SITE_URL}/#organization`,
              },
              breadcrumb: {
                "@id": `${SITE_URL}/#breadcrumb`,
              },
              inLanguage: "en-US",
            },
          ],
        }}
      />
      <HashScroll />
      <Navbar />
      
      {/* Wrapper diubah: Menghilangkan gap agar jarak murni dari padding (py) masing-masing komponen */}
      <div className="flex flex-col w-full">
        <Hero projects={worksData} />
        
        <div data-nosnippet>
          <ScrollReveal>
            <ProjectCarousel projects={worksData} />
          </ScrollReveal>
        </div>
        
        <ScrollReveal>
          <OurServices />
        </ScrollReveal>
        
        <WhyKaluna />
        
        <ScrollReveal>
          <OurWorks />
        </ScrollReveal>
        
        <ScrollReveal>
          <Clients />
        </ScrollReveal>
        
        <ScrollReveal>
          <Deliver testimonials={testimonialsData} />
        </ScrollReveal>
        
        <ScrollReveal>
          <CTA />
        </ScrollReveal>
      </div>

      <Footer />
    </main>
  );
}