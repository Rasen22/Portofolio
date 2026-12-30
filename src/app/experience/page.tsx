'use client';

import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { LuDownload } from 'react-icons/lu';
import { Navbar, Footer } from '@/components/layout';
import { timelineData, type EnrichedMilestone } from '@/logic/Logic_experience';
import { AtelierButton, RevealText } from '@/components/ui';

function ExperienceMilestoneCard({
  milestone,
  index,
}: {
  milestone: EnrichedMilestone;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const num = String(index + 1).padStart(2, '0');

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 96%', 'end 6%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  // Smooth bidirectional scroll In & Out motion while keeping text crisp & readable
  const cardY = useTransform(smooth, [0, 0.14, 0.86, 1], [38, 0, 0, -24]);
  const cardScale = useTransform(smooth, [0, 0.14, 0.86, 1], [0.965, 1, 1, 0.975]);
  const cardOpacity = useTransform(smooth, [0, 0.12, 0.88, 1], [0.52, 1, 1, 0.58]);
  const nodeScale = useTransform(smooth, [0, 0.18, 0.82, 1], [0.82, 1.15, 1.15, 0.85]);

  return (
    <div ref={cardRef} className="relative">
      {/* Timeline Node Marker Synced to Card Scroll Position */}
      <motion.span
        aria-hidden="true"
        style={prefersReduced ? undefined : { scale: nodeScale }}
        className={`absolute -left-[33px] sm:-left-[43px] top-9 w-4 h-4 rounded-full border-[2.5px] z-10 will-change-transform ${
          milestone.isOngoing
            ? 'bg-accent border-accent'
            : 'bg-surface border-cobalt'
        }`}
      />

      <motion.article
        style={
          prefersReduced
            ? undefined
            : {
                y: cardY,
                scale: cardScale,
                opacity: cardOpacity,
              }
        }
        className="relative atelier-card !rounded-[26px] p-6 sm:p-9 will-change-transform"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 mb-5 hairline-b">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              <span className="badge-cobalt px-3 py-1 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                {milestone.date}
              </span>
              {milestone.isOngoing && (
                <span className="badge-emerald inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-emerald" />
                  Ongoing
                </span>
              )}
              {!milestone.isOngoing && milestone.badge && (
                <span className="badge-accent inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                  {milestone.badge}
                </span>
              )}
            </div>

            <h2 className="font-jakarta font-bold text-xl sm:text-2xl tracking-[-0.025em] text-primary">
              {milestone.title}
            </h2>
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] mt-1.5 text-cobalt">
              {milestone.organization}
            </p>
          </div>

          <span
            className={`font-serif italic text-5xl sm:text-6xl leading-none shrink-0 ${
              milestone.isOngoing ? 'text-accent' : 'text-cobalt opacity-80'
            }`}
          >
            {num}
          </span>
        </div>

        <p className="text-[15.5px] sm:text-[16px] leading-[1.78] text-secondary">
          {milestone.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {milestone.tags.map((tag) => (
            <span
              key={tag}
              className="tag-chip px-3 py-1 rounded-full font-mono text-[11px] font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.article>
    </div>
  );
}

export default function ExperiencePage() {
  const streamRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: streamRef,
    offset: ['start 72%', 'end 68%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const total = timelineData.milestones.length;
  const [activeIndex, setActiveIndex] = useState(1);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(total, Math.max(1, Math.round(latest * (total - 1)) + 1));
    setActiveIndex(idx);
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip relative bg-background">
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 pb-24 sm:pb-32">
          {/* Sticky Left Editorial Rail + Right Full-Width Architectural Dossier Stream */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* LEFT STICKY RAIL */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 lg:sticky lg:top-28 space-y-7"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] mb-4 text-cobalt">
                  Career &amp; Education
                </p>
                <h1 className="font-jakarta font-bold tracking-[-0.045em] leading-[0.98] text-[clamp(2.5rem,4.6vw,3.9rem)] text-primary">
                  <RevealText>
                    Journey{' '}
                    <span className="font-serif italic font-normal text-cobalt text-[1.08em]">
                      Dossier.
                    </span>
                  </RevealText>
                </h1>
                <p className="mt-4 text-[15.5px] leading-[1.72] text-secondary">
                  {timelineData.header.subtitle}
                </p>
              </div>

              {/* Live Scroll-Progress Chapter Counter Card with In/Out Number Roll */}
              <div className="rounded-[24px] p-6 cinema-stage-bg border border-[#2E2C29] text-[#EDE8DF]">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A39D93]">
                  Active Chapter
                </span>
                <div className="mt-2 flex items-baseline gap-2 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeIndex}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block font-serif italic text-6xl leading-none text-[#C2A47E]"
                    >
                      {String(activeIndex).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                  <span className="font-mono text-sm text-[#A39D93]">
                    / {String(total).padStart(2, '0')}
                  </span>
                </div>

                {/* Live Scroll Progress Track */}
                <div className="mt-4 h-[3px] w-full rounded-full bg-[#EDE8DF]/15 overflow-hidden">
                  <motion.div
                    style={{ scaleX: lineScaleY }}
                    className="h-full w-full origin-left rounded-full bg-[#C2A47E]"
                  />
                </div>

                <div className="mt-5 pt-4 border-t border-[#2E2C29] grid grid-cols-2 gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A39D93]">
                  <span>3.88 / 4.00 GPA</span>
                  <span>Jakarta, ID</span>
                </div>
              </div>

              {/* High-Contrast Quick Anchor Chips */}
              <div className="flex flex-wrap gap-2">
                {['Education', 'UI/UX', 'Frontend', 'Full-Stack'].map((tag) => (
                  <span
                    key={tag}
                    className="tag-chip px-3 py-1 rounded-full font-mono text-[10.5px] font-semibold"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <AtelierButton
                href="/Assets/CV Farhan Rasendriya.pdf"
                download="CV Farhan Rasendriya.pdf"
                variant="cobalt"
                size="lg"
              >
                <LuDownload className="w-4 h-4" />
                <span>Download Full CV</span>
              </AtelierButton>
            </motion.aside>

            {/* RIGHT FULL-WIDTH DOSSIER STREAM WITH BIDIRECTIONAL IN/OUT CARDS */}
            <div ref={streamRef} className="lg:col-span-8 relative pl-9 sm:pl-12">
              {/* Left-Anchored Scroll-Drawn Cobalt → Vermilion Beam */}
              <div
                aria-hidden="true"
                className="absolute left-2.5 sm:left-3 top-2 bottom-2 w-[2px] bg-line-strong"
              />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute left-2.5 sm:left-3 top-2 bottom-2 w-[3px] rounded-full origin-top bg-gradient-to-b from-[var(--cobalt)] to-[var(--accent)]"
              />

              <div className="space-y-7">
                {timelineData.milestones.map((milestone, index) => (
                  <ExperienceMilestoneCard
                    key={milestone.id}
                    milestone={milestone}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
