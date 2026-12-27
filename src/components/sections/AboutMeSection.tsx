'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu';
import { aboutMeData } from '@/logic/Logic_aboutMe';
import {
  AtelierButton,
  EditorialSectionHead,
  ScrollRevealWords,
} from '@/components/ui';

export default function AboutMeSection() {
  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ['start 92%', 'center 52%'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  // Scroll-scrubbed architectural shutter unveil on portrait
  const clipPath = useTransform(
    smooth,
    [0, 1],
    ['inset(10% 4% 10% 4% round 28px)', 'inset(0% 0% 0% 0% round 28px)']
  );
  const imgScale = useTransform(smooth, [0, 1], [1.14, 1]);

  return (
    <section
      id="about-me"
      className="section-sheet-light relative z-20 -mt-8 lg:-mt-16 pt-16 sm:pt-24 pb-16 sm:pb-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Sheet Drag Handle */}
        <div className="flex justify-center mb-10 sm:mb-12" aria-hidden="true">
          <span className="w-16 h-1.5 rounded-full bg-line-strong" />
        </div>

        {/* Top Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-8">
            <EditorialSectionHead
              index="01"
              eyebrow="Profile & Philosophy"
              title="Designing with"
              italicWord="clarity & motion."
            />
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <AtelierButton href="/about" variant="ink" size="md">
              <span>Full Profile</span>
              <LuArrowRight className="w-4 h-4" />
            </AtelierButton>
            <AtelierButton href="/experience" variant="outline" size="md">
              <span>Experience</span>
              <LuArrowUpRight className="w-4 h-4" />
            </AtelierButton>
          </div>
        </div>

        {/* NEW 12-Column Asymmetric Architectural Bento Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* TILE A (5 cols): Warm Obsidian Narrative with ScrollRevealWords */}
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-[28px] p-7 sm:p-9 cinema-stage-bg border border-[#2E2C29] shadow-gallery-hover flex flex-col justify-between min-h-[360px] text-[#EDE8DF]"
          >
            <div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A39D93] block mb-5">
                Manifesto · 2026
              </span>
              <ScrollRevealWords
                text={aboutMeData.description}
                className="text-[19px] sm:text-[21px] font-medium leading-[1.58] tracking-[-0.012em] text-[#EDE8DF]"
              />
            </div>

            <blockquote className="mt-8 pt-5 font-serif italic text-[22px] sm:text-[25px] leading-[1.28] border-t border-[#2E2C29] text-[#C2A47E]">
              “Good design is invisible; great craft is felt.”
            </blockquote>
          </motion.div>

          {/* TILE B (4 cols): Scroll-Unveiled Shutter Portrait */}
          <div ref={portraitRef} className="lg:col-span-4 relative min-h-[360px]">
            <motion.div
              style={{ clipPath }}
              className="relative h-full min-h-[360px] w-full overflow-hidden rounded-[28px] shadow-gallery-hover will-change-transform group"
            >
              <motion.div
                style={{ scale: imgScale }}
                className="relative w-full h-full will-change-transform"
              >
                <Image
                  src={aboutMeData.image}
                  alt="Farhan Rasendriya portrait"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 92vw, 380px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </motion.div>
            </motion.div>

            {/* Bottom Centered High-Contrast Credential Pill */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap shadow-gallery-hover bg-[#111110]/[0.92] text-[#EDE8DF] backdrop-blur-[12px] border border-[#EDE8DF]/25">
              <span className="w-2 h-2 rounded-full bg-[#C2A47E]" />
              <span>GPA 3.88 / 4.00 · UNAS</span>
            </div>
          </div>

          {/* TILE C (3 cols): Warm Bronze Vertical Feature Discipline 01 */}
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 rounded-[28px] p-7 shadow-gallery-hover flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 min-h-[300px] bg-accent text-accent-fg"
          >
            <div>
              <span className="font-serif italic text-6xl leading-none block opacity-90">
                01
              </span>
              <h3 className="font-jakarta font-semibold text-xl tracking-[-0.02em] mt-5 leading-snug">
                User-Centered UI/UX
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.68] opacity-85">
                Information architecture, scalable Figma design systems, and validated interactive prototypes.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#FAF8F4]/25 dark:border-[#111110]/20 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] opacity-85">
              Figma · Prototypes · UX
            </div>
          </motion.div>

          {/* TILE D (6 cols): Warm Surface Horizontal Bento Discipline 02 */}
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 group atelier-card !rounded-[28px] p-7 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-[16px] flex items-center justify-center font-serif italic text-2xl bg-accent text-accent-fg shrink-0">
                  02
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Discipline
                  </span>
                  <h3 className="font-jakarta font-semibold text-xl tracking-[-0.02em] text-primary">
                    Smooth Frontend Craft
                  </h3>
                </div>
              </div>
              <span className="card-arrow-badge w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                <LuArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.68] max-w-[54ch] text-secondary">
              Accessible, fluid, scroll-choreographed interfaces engineered for crisp speed and real visual delight.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Next.js', 'React', 'Astro', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                <span
                  key={tech}
                  className="tag-chip px-3 py-1 rounded-full font-mono text-[10.5px] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* TILE E (6 cols): Sculpted Horizontal Bento Discipline 03 */}
          <motion.div
            initial={{ y: 18 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 group atelier-card !rounded-[28px] p-7 sm:p-8 flex flex-col justify-between bg-stone"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-[16px] flex items-center justify-center font-serif italic text-2xl bg-primary text-background shrink-0">
                  03
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Discipline
                  </span>
                  <h3 className="font-jakarta font-semibold text-xl tracking-[-0.02em] text-primary">
                    Full-Stack Delivery
                  </h3>
                </div>
              </div>
              <span className="card-arrow-badge w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                <LuArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <p className="mt-4 text-[14.5px] leading-[1.68] max-w-[54ch] text-secondary">
              End-to-end production systems from relational database modeling to live deployment and stakeholder handoff.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Laravel', 'PHP', 'PostgreSQL', 'MySQL', 'cPanel'].map((tech) => (
                <span
                  key={tech}
                  className="tag-chip px-3 py-1 rounded-full font-mono text-[10.5px] font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
