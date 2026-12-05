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
  GalleryPreview,
  MachineTeaser,
  StatsBand,
  TrustStrip,
  WhyChoose,
} from '@/components/sections/HomeSections';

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
      <GalleryPreview />
      <CustomerMarquee />
      <WhyChoose />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
