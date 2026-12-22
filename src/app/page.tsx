'use client';

import { Navbar, Footer } from '@/components/layout';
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
      <main className="flex-1 overflow-x-clip">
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
