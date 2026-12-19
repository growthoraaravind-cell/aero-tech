import { Seo } from '@/components/ui/Seo';
import { PAGE_SEO } from '@/data/seo';
import { FAQS } from '@/data/chatbot';
import { Hero } from '@/components/sections/Hero';
import {
  AboutPreview,
  CapabilityCards,
  CtaBanner,
  CustomerMarquee,
  FaqSection,
  MachineTeaser,
  StatsBand,
  TrustStrip,
  WhyChoose,
} from '@/components/sections/HomeSections';
/* ADDED: client content */
import { IndustryCards } from '@/components/sections/IndustryCards';
import { industries } from '@/data/servicesIndustries';

export default function Home() {
  return (
    <>
      <Seo {...PAGE_SEO.home} withOrg faqs={FAQS} />
      <Hero />
      <TrustStrip />
      <AboutPreview />
      <CapabilityCards />
      <StatsBand />
      <MachineTeaser />
      <CustomerMarquee />
      <WhyChoose />
      {/* ADDED: client content */}
      <IndustryCards items={industries.items} compact />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
