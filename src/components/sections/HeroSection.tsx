'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LuDownload, LuArrowRight, LuSparkles } from 'react-icons/lu';
import { heroData, itemVariants, photoVariants } from '@/logic/Logic_hero';
import { CountUpNumber, RotatingStamp } from '@/components/ui';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth multi-depth parallax
  const textY = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.18]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center overflow-x-clip overflow-y-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Mixed Pattern Layer 1: Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pattern-grid absolute inset-0 pointer-events-none"
      />

      {/* Ambient Cobalt + Orange Gradient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full blur-[130px] opacity-30"
        style={{ background: 'var(--cobalt)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full blur-[130px] opacity-25"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-7 min-w-0"
          >
            {/* Status Pill */}
            <motion.div
              variants={itemVariants}
              custom={0}
              initial="hidden"
              animate="visible"
              className="mb-6"
            >
              <span
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-[11px] font-mono font-semibold uppercase tracking-[0.14em]"
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: 'var(--emerald)' }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ background: 'var(--emerald)' }}
                  />
                </span>
                {heroData.badge}
              </span>
            </motion.div>

            {/* Editorial Display Heading */}
            <motion.h1
              variants={itemVariants}
              custom={1}
              initial="hidden"
              animate="visible"
              className="font-poppins font-bold tracking-[-0.04em] leading-[1.03] break-words"
              style={{
                fontSize: 'clamp(2.1rem, 6vw, 4.9rem)',
                color: 'var(--text-primary)',
              }}
            >
              <span className="font-light block mb-1" style={{ color: 'var(--text-secondary)' }}>
                {heroData.greeting}
              </span>
              <span className="text-gradient-accent">{heroData.name}</span>
            </motion.h1>

            {/* Role Subtitle */}
            <motion.p
              variants={itemVariants}
              custom={2}
              initial="hidden"
              animate="visible"
              className="mt-5 text-lg sm:text-2xl font-semibold tracking-[-0.015em]"
              style={{ color: 'var(--text-primary)' }}
            >
              {heroData.role}
            </motion.p>

            {/* Value Proposition */}
            <motion.p
              variants={itemVariants}
              custom={3}
              initial="hidden"
              animate="visible"
              className="mt-4 text-sm sm:text-base leading-relaxed max-w-xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {heroData.summary}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              custom={4}
              initial="hidden"
              animate="visible"
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="/Assets/CV Farhan Rasendriya.pdf"
                download="CV Farhan Rasendriya.pdf"
                className="btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold tracking-wide"
              >
                <LuDownload className="w-4 h-4" />
                {heroData.buttons.download}
              </a>

              <Link
                href="/contact"
                className="btn-secondary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold tracking-wide"
              >
                {heroData.buttons.contact}
                <LuArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Animated Count-Up Stats Bar */}
            <motion.div
              variants={itemVariants}
              custom={5}
              initial="hidden"
              animate="visible"
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-0 rounded-2xl p-2 sm:p-0 glass-panel w-full max-w-2xl"
            >
              {heroData.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`px-3 sm:px-4 py-3 sm:py-4 min-w-0 ${
                    idx > 0 ? 'sm:border-l sm:border-[var(--border-subtle)]' : ''
                  }`}
                >
                  <div
                    className="font-poppins font-bold text-xl sm:text-[28px] leading-none tracking-[-0.03em]"
                    style={{ color: idx === 0 || idx === 3 ? 'var(--accent)' : 'var(--text-primary)' }}
                  >
                    <CountUpNumber value={stat.value} />
                  </div>
                  <div
                    className="mt-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.06em] leading-snug"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Portrait Showcase Column */}
          <motion.div
            variants={photoVariants}
            initial="hidden"
            animate="visible"
            style={{ y: photoY, scale: photoScale }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              {/* Offset Cobalt/Orange Architectural Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.2rem] rotate-[3deg] opacity-60 transition-transform duration-500"
                style={{
                  border: '1.5px solid var(--accent-border)',
                  background: 'linear-gradient(145deg, var(--cobalt-soft), transparent 60%)',
                }}
              />

              {/* Main Framed Portrait */}
              <div
                className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-studio group"
                style={{
                  background: 'var(--bg-card-solid)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <Image
                  src="/Assets/Profile/Profile1.jpg"
                  alt="Farhan Rasendriya — UI/UX Designer & Front-end Developer"
                  fill
                  priority
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Soft Vignette Gradient */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070A14]/70 via-transparent to-transparent"
                />

                {/* Bottom Glass Chip Inside Frame */}
                <div
                  className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-2xl flex items-center justify-between"
                  style={{
                    background: 'rgba(7, 10, 20, 0.72)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(245, 239, 230, 0.14)',
                  }}
                >
                  <div>
                    <p className="text-xs font-bold text-[#F5EFE6]">Jakarta Selatan, ID</p>
                    <p className="text-[11px] font-mono text-[#C6CBDB]">UI/UX • Next.js • Laravel</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#FF7A30]/20 flex items-center justify-center text-[#FF7A30]">
                    <LuSparkles className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {/* Rotating Stamp (Desain D Signature Element) */}
              <div className="hidden sm:block absolute -top-10 -left-10 z-20">
                <RotatingStamp size={122} href="#contact-cta" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 z-10 pointer-events-none"
      >
        <span
          className="text-[10px] font-mono uppercase tracking-[0.22em]"
          style={{ color: 'var(--text-muted)' }}
        >
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full flex items-start justify-center p-1"
          style={{ border: '1.5px solid var(--border-strong)' }}
        >
          <span
            className="w-1 h-2 rounded-full"
            style={{ background: 'var(--accent)' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
