'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LuDownload, LuArrowRight, LuChevronRight } from 'react-icons/lu';
import { Navbar, Footer } from '@/components/layout';
import { useAboutLogic } from '@/logic/Logic_about';
import { CountUpNumber } from '@/components/ui';

export default function AboutPage() {
  const { aboutData } = useAboutLogic();

  return (
    <>
      <Navbar />
      <main className="flex-1 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        {/* Dot-Matrix Pattern Header */}
        <div
          aria-hidden="true"
          className="pattern-dots absolute inset-x-0 top-0 h-[560px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 -right-32 w-[420px] h-[420px] rounded-full blur-[130px] opacity-25"
          style={{ background: 'var(--accent)' }}
        />

        <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-36">
          {/* Breadcrumb */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] mb-6"
            style={{ color: 'var(--text-muted)' }}
          >
            <Link href="/" className="hover:text-[var(--accent)] transition-colors">
              {aboutData.breadcrumb.home}
            </Link>
            <LuChevronRight className="w-3.5 h-3.5" />
            <span style={{ color: 'var(--accent)' }}>{aboutData.breadcrumb.current}</span>
          </motion.nav>

          {/* Editorial Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-poppins font-bold tracking-[-0.04em] leading-[1.04] mb-12"
            style={{
              fontSize: 'clamp(2.5rem, 5.8vw, 4.4rem)',
              color: 'var(--text-primary)',
            }}
          >
            {aboutData.title.text}{' '}
            <span className="text-gradient-accent font-light">{aboutData.title.highlight}</span>
          </motion.h1>

          {/* Two-Column Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Narrative + Personal Metadata Card (<dl>) */}
            <div className="lg:col-span-7 space-y-6">
              {aboutData.description.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 + idx * 0.1 }}
                  className="text-base sm:text-[17px] leading-[1.82]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {paragraph}
                </motion.p>
              ))}

              {/* Structured Personal Details Card (Desain B/C/D Fusion) */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="rounded-[28px] p-6 sm:p-8 glass-panel mt-8"
              >
                <div className="flex items-center justify-between mb-5">
                  <h2
                    className="text-[11px] font-mono font-bold uppercase tracking-[0.16em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    {'//'} {aboutData.personalDetails.title}
                  </h2>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase"
                    style={{ background: 'var(--emerald-soft)', color: 'var(--emerald)' }}
                  >
                    ● Available
                  </span>
                </div>

                <dl className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                  {aboutData.personalDetails.items.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-4 py-3.5"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <dt
                        className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] pt-0.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {item.label}
                      </dt>
                      <dd
                        className="text-sm sm:text-[15px] font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="/Assets/CV Farhan Rasendriya.pdf"
                    download="CV Farhan Rasendriya.pdf"
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                  >
                    <LuDownload className="w-4 h-4" />
                    {aboutData.buttons.download}
                  </a>
                  <Link
                    href="/contact"
                    className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                  >
                    {aboutData.buttons.contact}
                    <LuArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Portrait + Pull Quote */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-[400px] mx-auto lg:ml-auto">
                {/* Floating Experience Pill */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -right-2 sm:-right-5 z-20 rounded-2xl px-4 py-3 shadow-glow-accent"
                  style={{ background: 'var(--accent)', color: '#070A14' }}
                >
                  <div className="font-poppins font-extrabold text-2xl leading-none">
                    <CountUpNumber value={aboutData.experienceBadge.value} />
                  </div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider mt-1">
                    {aboutData.experienceBadge.label}
                  </div>
                </motion.div>

                {/* Portrait Card */}
                <div
                  className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-studio"
                  style={{
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg-card-solid)',
                  }}
                >
                  <Image
                    src="/Assets/Profile/Profile1.jpg"
                    alt="Farhan Rasendriya"
                    fill
                    priority
                    className="object-cover object-top"
                  />
                </div>

                {/* Editorial Pull Quote (Desain C Inspired) */}
                <blockquote
                  className="mt-8 pl-5 border-l-2"
                  style={{ borderColor: 'var(--accent)' }}
                >
                  <p
                    className="font-poppins text-xl sm:text-2xl font-light tracking-[-0.025em] leading-[1.35]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {aboutData.quote.text}{' '}
                    <span className="font-semibold text-gradient-accent">
                      {aboutData.quote.highlight}
                    </span>
                  </p>
                </blockquote>
              </div>
            </motion.div>
          </div>

          {/* 3 Pillars of Craft */}
          <div className="mt-24">
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-6"
              style={{ color: 'var(--accent)' }}
            >
              {'//'} How I Work
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aboutData.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 + idx * 0.08 }}
                  className="card-popup rounded-[24px] p-7 glass-panel relative overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 right-4 font-poppins font-extrabold text-7xl opacity-[0.06] select-none pointer-events-none"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {pillar.number}
                  </span>
                  <span
                    className="text-xs font-mono font-bold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {pillar.number}.
                  </span>
                  <h3
                    className="font-poppins font-bold text-xl mt-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
