import type { Metadata } from 'next';
import Link from 'next/link';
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

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default async function Home() {
  const worksData = await getWorks();
  const testimonialsData = await getTestimonials();

  const sitelinks = [
    {
      name: 'Our Works',
      href: '/works',
      description:
        'Portofolio proyek, studi kasus Smart IoT System, dan implementasi fleet telemetry Kaluna Technology.',
    },
    {
      name: 'Our Services',
      href: '/services',
      description:
        'Layanan Smart IoT System komprehensif, otomasi industri, dan integrasi hardware edge computing.',
    },
    {
      name: 'Who We Are',
      href: '/who-we-are',
      description:
        'Profil Kaluna Technology, visi, tim embedded engineering, dan ekosistem Arsalynk.',
    },
    {
      name: 'Contact Us',
      href: '/contact',
      description:
        'Konsultasi teknis, penawaran harga, dan diskusi kebutuhan proyek IoT & otomasi industri.',
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFFFFF]">
      <HashScroll />
      <Navbar />

      {/* Accessible Semantic Sitelinks Navigation (Crawlable by Googlebot without altering visual UI) */}
      <section aria-labelledby="kaluna-brand-overview" className="sr-only">
        <div>
          <h2 id="kaluna-brand-overview">
            Kaluna Technology — Smart IoT System &amp; Industrial Telemetry Solutions
          </h2>
          <p>
            Kaluna Technology menghadirkan layanan Smart IoT System komprehensif, otomasi industri, fleet telemetry, dan manajemen sensor real-time untuk perusahaan modern di Indonesia.
          </p>
          <nav aria-label="Explore Kaluna Technology Sitelinks">
            {sitelinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                itemProp="url"
                itemScope
                itemType="https://schema.org/SiteNavigationElement"
              >
                <span itemProp="name">{item.name}</span>
                <span itemProp="description">{item.description}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      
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