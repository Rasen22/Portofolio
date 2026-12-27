'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { LuDownload, LuArrowUpRight, LuArrowDown, LuSparkles } from 'react-icons/lu';
import { heroData } from '@/logic/Logic_hero';
import {
  AtelierButton,
  CountUpNumber,
  DrawLine,
  LiveJakartaClock,
  RevealText,
  useSmoothScroll,
} from '@/components/ui';

export default function HeroSection() {
  const outerRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    restDelta: 0.001,
  });

  // Sticky depth-recede as About Me rises over Hero
  const stageScale = useTransform(smooth, [0, 1], [1, 0.92]);
  const stageOpacity = useTransform(smooth, [0, 0.85, 1], [1, 0.42, 0.22]);
  const stageY = useTransform(smooth, [0, 1], [0, -28]);
  const stageRadius = useTransform(smooth, [0, 1], [0, 36]);

  // Opposite horizontal poster glide on scroll
  const leftNameX = useTransform(smooth, [0, 1], [0, -56]);
  const rightNameX = useTransform(smooth, [0, 1], [0, 56]);
  const archY = useTransform(smooth, [0, 1], [0, 26]);
  const archScale = useTransform(smooth, [0, 1], [1, 1.05]);

  return (
    <section
      id="home"
      ref={outerRef}
      className="relative z-10 lg:min-h-[108svh] bg-background"
    >
      <motion.div
        style={{
          scale: stageScale,
          opacity: stageOpacity,
          y: stageY,
          borderRadius: stageRadius,
        }}
        className="lg:sticky lg:top-0 pt-24 sm:pt-28 pb-14 sm:pb-16 overflow-hidden will-change-transform bg-background origin-top"
      >
        {/* Subtle Warm Bronze Ambient Halo Behind Center Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full opacity-[0.10] blur-3xl bg-accent"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Masthead Strip */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-between gap-3 pb-3.5"
          >
            <LiveJakartaClock className="text-muted" />
            <div className="badge-emerald inline-flex items-center gap-2 px-3.5 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-emerald" />
              <span>Open for Freelance &amp; Full-Time</span>
            </div>
          </motion.div>

          <DrawLine color="var(--border-strong)" />

          {/* Centered Monumental Poster Masthead */}
          <div className="pt-5 sm:pt-6 pb-5 sm:pb-6 text-center">
            <h1 className="font-jakarta font-bold tracking-[-0.05em] leading-[0.95] flex flex-wrap items-baseline justify-center gap-x-4 sm:gap-x-6 text-[clamp(2.65rem,6.8vw,6rem)] text-primary">
              <motion.span style={{ x: leftNameX }} className="inline-block will-change-transform">
                <RevealText delay={0.04}>FARHAN</RevealText>
              </motion.span>
              <motion.span style={{ x: rightNameX }} className="inline-block will-change-transform">
                <RevealText delay={0.14}>
                  <span className="font-serif italic font-normal tracking-[-0.015em] text-[1.08em] text-accent">
                    Rasendriya
                  </span>
                </RevealText>
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-muted"
            >
              UI/UX Designer &amp; Front-end Developer · Studio Edition
            </motion.p>
          </div>

          <DrawLine className="mb-7 sm:mb-8" />

          {/* NEW 3-Column Editorial Poster Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
            {/* LEFT WING: Expressive Statement + Actions + Scroll Cue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] mb-4 text-accent">
                <LuSparkles className="w-3.5 h-3.5" />
                <span>Selected Craft</span>
              </span>

              <p className="text-[16px] sm:text-[17.5px] leading-[1.68] max-w-[34ch] text-secondary">
                I turn complex product ideas into{' '}
                <span className="font-serif italic text-[1.22em] text-primary">
                  expressive, tactile
                </span>{' '}
                interfaces — uniting Figma craft with crisp React, Next.js, Astro &amp; Laravel engineering.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-start gap-3 w-full sm:w-auto">
                <AtelierButton
                  href="/Assets/CV Farhan Rasendriya.pdf"
                  download="CV Farhan Rasendriya.pdf"
                  variant="cobalt"
                  size="lg"
                >
                  <LuDownload className="w-4 h-4" />
                  <span>Download CV</span>
                </AtelierButton>

                <AtelierButton href="/contact" variant="outline" size="lg">
                  <span>Start a Conversation</span>
                  <LuArrowUpRight className="w-4 h-4" />
                </AtelierButton>
              </div>

              <button
                type="button"
                onClick={() => scrollTo('#about-me', 0)}
                className="hidden lg:inline-flex items-center gap-2.5 mt-9 font-mono text-[10.5px] uppercase tracking-[0.16em] cursor-pointer transition-colors text-muted hover:text-[var(--accent)] bg-transparent border-0 p-0"
              >
                <span className="w-6 h-6 rounded-full flex items-center justify-center border border-current">
                  <LuArrowDown className="w-3 h-3 animate-bounce" />
                </span>
                <span>Scroll to explore</span>
              </button>
            </motion.div>

            {/* CENTER FOCAL FRAME: Clean Rectangular Portrait Box */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: archY }}
              className="lg:col-span-4 flex justify-center order-1 lg:order-2 will-change-transform"
            >
              <div className="relative w-full max-w-[330px]">
                {/* Cobalt Architectural Offset Frame Halo */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[26px] opacity-25 border-2 border-cobalt"
                />

                {/* Foreground Clean Rectangular Portrait Box */}
                <div className="relative z-10 p-2 rounded-[22px] shadow-gallery-hover bg-surface border border-line">
                  <div className="relative h-[370px] sm:h-[410px] w-full overflow-hidden rounded-[16px]">
                    <motion.div
                      style={{ scale: archScale }}
                      className="relative w-full h-full will-change-transform"
                    >
                      <Image
                        src="/Assets/Profile/Profile1.jpg"
                        alt="Farhan Rasendriya — UI/UX Designer & Front-end Developer"
                        fill
                        priority
                        sizes="(max-width: 1024px) 86vw, 340px"
                        className="object-cover object-top"
                      />
                    </motion.div>

                    {/* Clean Centered Coordinates Glass Pill */}
                    <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap bg-[#111110]/[0.86] text-[#EDE8DF] backdrop-blur-[12px] border border-[#EDE8DF]/25">
                      JAKARTA · 6.2°S · UNAS
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT WING: Studio Live Brief Card + 2x2 Architectural Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 order-3"
            >
              <div className="atelier-card !rounded-[26px] p-5 sm:p-6">
                {/* Featured Release Mini-Header */}
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-line">
                  <div>
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                      Featured Release
                    </span>
                    <Link
                      href="/project/1"
                      className="inline-flex items-center gap-1.5 font-jakarta font-semibold text-[15px] mt-0.5 text-primary hover:text-[var(--accent)] transition-colors"
                    >
                      <span>SagawaGroup.id</span>
                      <LuArrowUpRight className="w-3.5 h-3.5 text-accent" />
                    </Link>
                  </div>
                  <span className="badge-accent px-2.5 py-1 rounded-full font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em]">
                    Live
                  </span>
                </div>

                {/* 2x2 Architectural Metric Grid (Single Bronze Accent + Warm Neutral) */}
                <div className="grid grid-cols-2 gap-3">
                  {heroData.stats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={`rounded-[18px] p-3.5 transition-transform duration-300 hover:-translate-y-0.5 border ${idx === 0
                          ? 'bg-accent text-accent-fg border-transparent'
                          : idx === 3
                            ? 'bg-primary text-background border-transparent'
                            : 'bg-background text-primary border-line'
                        }`}
                    >
                      <div className="font-serif text-3xl sm:text-[34px] leading-none">
                        <CountUpNumber value={stat.value} />
                      </div>
                      <p
                        className={`mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.11em] leading-snug ${idx === 0 || idx === 3 ? 'opacity-80' : 'text-muted'
                          }`}
                      >
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Current Focus Chips */}
                <div className="mt-4 pt-4 flex flex-wrap items-center gap-1.5 border-t border-line">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] mr-1 text-muted">
                    Focus:
                  </span>
                  {['Figma', 'Next.js', 'Astro', 'Laravel'].map((chip) => (
                    <span
                      key={chip}
                      className="tag-chip px-2.5 py-0.5 rounded-full font-mono text-[10px] font-medium"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
