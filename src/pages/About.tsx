import { LuBuilding2, LuCompass, LuGem, LuNetwork, LuUsers } from 'react-icons/lu';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';
import { ShapeImage } from '@/components/ui/ShapeImage';
import { PAGE_SEO } from '@/data/seo';
import { COMPANY } from '@/data/company';
import { img } from '@/data/images';
import { CoreValuesGrid, MissionVision, TeamGrid, TeamStrength } from '@/components/sections/PageSections';
import { OrgChart } from '@/components/sections/Diagrams';
import { CtaBanner } from '@/components/sections/HomeSections';
import { content } from '@/data/content';

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
];

export default function About() {
  return (
    <>
      <Seo {...PAGE_SEO.about} crumbs={crumbs} />
      <PageHero
        title="About Aero Platina Technologies Private Limited"
        intro="An AS9100D-certified manufacturer of precision components, assemblies, tooling and ground-support equipment for aerospace, defence, space and related industries."
        crumbs={crumbs}
      />

      <Section id="overview" labelledBy="overview-title">
        <div className="split">
          <div className="split__text">
            <SectionHeading id="overview-title" eyebrow="Company Overview" icon={LuBuilding2} title="Quality and On-Time Delivery in Aerospace and Defence" />
            <Reveal>
              <p>{COMPANY.intro}</p>
              <p>{COMPANY.intro2}</p>
              <p>
                AS9100D processes, CMM-backed inspection and traceability underpin our focus on precision, repeatability, reliability and
                on-time delivery. We continually develop our people and systems to support evolving aerospace and related industrial
                requirements.
              </p>
            </Reveal>
          </div>
          <Reveal direction="right">
            <ShapeImage image={img('facility/facility-exterior', 'Aero Platina Technologies Private Limited building at the Hi-Tech Defence and Aerospace Park, Devanahalli')} shape="slant" ratio="4 / 3" />
          </Reveal>
        </div>
      </Section>

      {/* ADDED: more content */}
      <Section id="overview-more" tone="tint" labelledBy="overview-more-title">
        <SectionHeading id="overview-more-title" eyebrow="Our Story" icon={LuBuilding2} title="A Company Built Around Quality and Responsibility" />
        {content.about.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <ul className="grid grid--3">
          {content.about.whyBoxes.map((box) => (
            <Reveal as="li" key={box.title}>
              <div className="why-card">
                <h3>{box.title}</h3>
                <p>{box.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="mission-vision" tone="tint" labelledBy="mv-title">
        <SectionHeading id="mv-title" eyebrow="Mission and Vision" icon={LuCompass} title="What Drives Us" align="center" />
        <MissionVision />
      </Section>

      <Section id="values" labelledBy="values-title">
        <SectionHeading id="values-title" eyebrow="Core Values" icon={LuGem} title="The Values We Work By" intro="Six commitments that shape every part we make and every relationship we build." align="center" />
        <CoreValuesGrid />
      </Section>

      <Section id="leadership" tone="tint" labelledBy="lead-title">
        <SectionHeading id="lead-title" eyebrow="Leadership Team" icon={LuUsers} title="Experience from Indian Aerospace and Industry" align="center" />
        <TeamGrid />
        <TeamStrength />
      </Section>

      <Section id="organisation" labelledBy="org-title-sec">
        <SectionHeading id="org-title-sec" eyebrow="Organisation Structure" icon={LuNetwork} title="How APT Is Organised" intro="Clear lines of responsibility from leadership to the shop floor." align="center" />
        <OrgChart />
      </Section>

      <CtaBanner />
    </>
  );
}
