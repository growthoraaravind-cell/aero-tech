import { LuFactory, LuListChecks, LuMicroscope, LuRotate3D, LuZap, LuExpand, LuWarehouse, LuPackageCheck } from 'react-icons/lu';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { PAGE_SEO } from '@/data/seo';
import { COMPANY } from '@/data/company';
import { img } from '@/data/images';
import { LazyMachineShowcase } from '@/components/three/LazyMachineShowcase';
import { InspectionEquipment, MachineryTable } from '@/components/sections/PageSections';
import { CtaBanner } from '@/components/sections/HomeSections';
import { infrastructure, machines, inspectionItems } from '@/data/content';
import { ProductDetail } from '@/components/sections/ProductDetail';
import { MiniDetailGrid } from '@/components/sections/MiniDetailGrid';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Infrastructure and Machines', path: '/infrastructure' },
];

const facts = [
  { icon: LuWarehouse, title: '13,450 sq ft hangar', text: COMPANY.infrastructure.hangar + ', with room for more.' },
  { icon: LuExpand, title: '5,000+ sq ft ready', text: COMPANY.infrastructure.extra + '.' },
  { icon: LuZap, title: 'UPS-backed', text: COMPANY.infrastructure.power },
  { icon: LuPackageCheck, title: 'Traceable storage', text: COMPANY.infrastructure.storage },
];

export default function Infrastructure() {
  return (
    <>
      <Seo {...PAGE_SEO.infrastructure} crumbs={crumbs} />
      <PageHero
        title="Infrastructure and Machines"
        intro="A 13,450 sq ft industrial-standard hangar with 5-axis machining, a CNC lathe and a Carl Zeiss CMM, in the Hi-Tech Defence and Aerospace Park."
        crumbs={crumbs}
      />

      <Section id="facility" labelledBy="facility-title">
        <SectionHeading id="facility-title" eyebrow="Facility" icon={LuFactory} title="Industrial-Standard Hangar at Devanahalli" intro={COMPANY.infrastructure.expansion} />
        <div className="collage collage--wide">
          <Reveal direction="scale" className="collage__a">
            <ShapeImage image={img('facility/facility-hangar-wide', 'APT hangar with CNC machines and epoxy floor')} shape="slant" ratio="16 / 10" />
          </Reveal>
          <Reveal direction="scale" delay={0.15} className="collage__b">
            <ShapeImage image={img('facility/facility-exterior', 'APT building exterior')} shape="diamond" ratio="1 / 1" />
          </Reveal>
          <Reveal direction="scale" delay={0.3} className="collage__c">
            <ShapeImage image={img('facility/facility-machine-hall', 'CNC machine hall')} shape="hexagon" ratio="1 / 1" />
          </Reveal>
        </div>
        <ul className="grid grid--4 facts">
          {facts.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 0.08}>
              <div className="why-card">
                <span className="why-card__icon" aria-hidden="true">
                  <f.icon />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={infrastructure.facility} tone="white" />

      <Section id="machinery" tone="tint" labelledBy="mach-title">
        <SectionHeading id="mach-title" eyebrow="Machinery List" icon={LuListChecks} title="Ten CNC Machines, 5-Axis to Turning" intro="Haas, Hyundai WIA, Maple and Phillips machining centres plus a DX 200 CNC lathe." align="center" />
        <MachineryTable />
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={infrastructure.machineryOverview} tone="tint" />
      <MiniDetailGrid id="machinery-items" items={machines} />

      <Section id="machines-360" labelledBy="m360-page-title">
        <SectionHeading id="m360-page-title" eyebrow="360° Machine Gallery" icon={LuRotate3D} title="Rotate, Zoom and See How Each Machine Works" intro="Models are illustrative. Drag to rotate, scroll or pinch to zoom, and follow the step-by-step process." align="center" />
        <LazyMachineShowcase mode="full" />
      </Section>

      <Section id="inspection" tone="tint" labelledBy="insp-title">
        <SectionHeading id="insp-title" eyebrow="Quality and Inspection Equipment" icon={LuMicroscope} title="Measured, Not Assumed" intro="CAD-based CMM inspection, optical measurement, surface roughness testing and a full calibrated gauge room." align="center" />
        <InspectionEquipment />
      </Section>

      {/* ADDED: more content */}
      <ProductDetail detail={infrastructure.inspection} tone="tint" />
      <MiniDetailGrid id="inspection-items" items={inspectionItems} />

      <CtaBanner />
    </>
  );
}
