'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { LuDownload, LuBuilding2, LuCalendar } from 'react-icons/lu';
import { Navbar, Footer } from '@/components/layout';
import { timelineData, type EnrichedMilestone } from '@/logic/Logic_experience';
import { TiltSpotlightCard } from '@/components/ui';

function TimelineCard({
  milestone,
  index,
}: {
  milestone: EnrichedMilestone;
  index: number;
}) {
  const isLeft = index % 2 === 0;
  const num = String(index + 1).padStart(2, '0');

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-[1fr_64px_1fr] items-start gap-0 mb-10 md:mb-14">
      {/* Desktop Left Slot */}
      <div className={`hidden md:block ${isLeft ? 'pr-6' : ''}`}>
        {isLeft && <MilestoneContent milestone={milestone} num={num} index={index} fromLeft />}
      </div>

      {/* Center / Mobile-Left Node */}
      <div className="hidden md:flex justify-center pt-7 relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.12 + index * 0.08 }}
          className="relative flex items-center justify-center"
        >
          {milestone.isOngoing && (
            <span
              className="animate-ping absolute inline-flex h-8 w-8 rounded-full opacity-40"
              style={{ background: 'var(--accent)' }}
            />
          )}
          <span
            className="w-5 h-5 rounded-full block"
            style={{
              background: milestone.isOngoing ? 'var(--accent)' : 'var(--bg-primary)',
              border: '3px solid var(--accent)',
              boxShadow: milestone.isOngoing ? '0 0 18px rgba(255,122,48,0.55)' : 'none',
            }}
          />
        </motion.div>
      </div>

      {/* Desktop Right Slot */}
      <div className={`hidden md:block ${!isLeft ? 'pl-6' : ''}`}>
        {!isLeft && <MilestoneContent milestone={milestone} num={num} index={index} />}
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden pl-10 relative">
        <div
          className="absolute left-0 top-7 w-4 h-4 rounded-full z-10"
          style={{
            background: milestone.isOngoing ? 'var(--accent)' : 'var(--bg-primary)',
            border: '2.5px solid var(--accent)',
          }}
        />
        <MilestoneContent milestone={milestone} num={num} index={index} />
      </div>
    </div>
  );
}

function MilestoneContent({
  milestone,
  num,
  index,
  fromLeft = false,
}: {
  milestone: EnrichedMilestone;
  num: string;
  index: number;
  fromLeft?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: fromLeft ? -20 : 20, y: 12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <TiltSpotlightCard className="glass-panel rounded-[26px] p-6 sm:p-7">
        {/* Giant Watermark Number (Desain D Signature) */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-2 right-4 font-poppins font-extrabold text-[84px] leading-none opacity-[0.06]"
          style={{ color: 'var(--text-primary)' }}
        >
          {num}
        </span>

        {/* Meta Row: Date + Ongoing */}
        <div className="relative z-10 flex flex-wrap items-center gap-2.5 mb-3">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider"
            style={{
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              border: '1px solid var(--accent-border)',
            }}
          >
            <LuCalendar className="w-3 h-3" />
            {milestone.date}
          </span>

          {milestone.isOngoing && (
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider"
              style={{
                background: 'var(--emerald-soft)',
                color: 'var(--emerald)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: 'var(--emerald)' }}
              />
              Ongoing
            </span>
          )}
        </div>

        {/* Title & Organization */}
        <h3
          className="relative z-10 font-poppins font-bold text-lg sm:text-xl leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {milestone.title}
        </h3>
        <p
          className="relative z-10 flex items-center gap-1.5 text-xs font-mono font-semibold mt-1.5"
          style={{ color: 'var(--text-muted)' }}
        >
          <LuBuilding2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
          {milestone.organization}
        </p>

        {/* Description */}
        <p
          className="relative z-10 mt-3.5 text-sm sm:text-[15px] leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {milestone.description}
        </p>

        {/* Tags */}
        <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
          {milestone.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
              style={{
                background: 'var(--bg-primary)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </TiltSpotlightCard>
    </motion.div>
  );
}

export default function ExperiencePage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        {/* Blueprint Grid Background */}
        <div
          aria-hidden="true"
          className="pattern-grid absolute inset-x-0 top-0 h-[560px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[500px] h-[280px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'var(--cobalt)' }}
        />

        <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-36">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16 sm:mb-20"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-[11px] font-mono font-semibold uppercase tracking-[0.16em]"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-border)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Career &amp; Education
            </span>

            <h1
              className="font-poppins font-bold tracking-[-0.04em] leading-[1.05]"
              style={{
                fontSize: 'clamp(2.3rem, 5.4vw, 4rem)',
                color: 'var(--text-primary)',
              }}
            >
              My Life Journey{' '}
              <span className="text-gradient-accent font-light">Milestones</span>
            </h1>

            <p className="mt-4 text-base sm:text-[17px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {timelineData.header.subtitle}
            </p>

            <div className="mt-7">
              <a
                href="/Assets/CV Farhan Rasendriya.pdf"
                download="CV Farhan Rasendriya.pdf"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
              >
                <LuDownload className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </motion.header>

          {/* Scroll-Linked Timeline */}
          <div ref={timelineRef} className="relative max-w-5xl mx-auto">
            {/* Track (Desktop center / Mobile left) */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px]"
              style={{ background: 'var(--border-subtle)' }}
            />
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: beamScaleY,
                transformOrigin: '50% 0%',
                background: 'linear-gradient(180deg, #1B3A8C 0%, #FF7A30 65%, #FFB070 100%)',
              }}
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[3px] rounded-full shadow-glow-accent"
            />

            {/* Mobile Left Track */}
            <div
              aria-hidden="true"
              className="md:hidden absolute left-[7px] top-0 bottom-0 w-[2px]"
              style={{ background: 'var(--border-subtle)' }}
            />
            <motion.div
              aria-hidden="true"
              style={{
                scaleY: beamScaleY,
                transformOrigin: '50% 0%',
                background: 'linear-gradient(180deg, #1B3A8C 0%, #FF7A30 100%)',
              }}
              className="md:hidden absolute left-[6.5px] top-0 bottom-0 w-[3px] rounded-full"
            />

            {timelineData.milestones.map((milestone, idx) => (
              <TimelineCard key={milestone.id} milestone={milestone} index={idx} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
