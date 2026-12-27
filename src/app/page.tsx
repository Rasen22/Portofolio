'use client';

import { Navbar, Footer } from '@/components/layout';
import { ChapterRail } from '@/components/ui';
import {
  HeroSection,
  AboutMeSection,
  SkillSection,
  ProjectSection,
  ContactCtaSection,
} from '@/components/sections';

export default function Home() {
  return (
    <>
      <Navbar />
      <ChapterRail />
      <main className="flex-1 overflow-x-clip relative">
        <HeroSection />
        <AboutMeSection />
        <SkillSection />
        <ProjectSection />
        <ContactCtaSection />
      </main>
      <Footer />
    </>
  );
}
