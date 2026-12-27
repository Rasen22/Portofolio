'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { LuDownload, LuArrowUpRight, LuChevronRight, LuCheck } from 'react-icons/lu';
import { Navbar, Footer } from '@/components/layout';
import { useAboutLogic } from '@/logic/Logic_about';
import {
  AtelierButton,
  CountUpNumber,
  DrawLine,
  RevealText,
  ScrollInOut,
} from '@/components/ui';

type StoryTab = 'background' | 'philosophy' | 'toolkit';

const processSteps = [
  {
    num: '01',
    title: 'Discover & Structure',
    desc: 'Mapping business goals, user journeys, and information architecture before opening any visual canvas.',
    tone: 'cobalt' as const,
  },
  {
    num: '02',
    title: 'Craft & Prototype',
    desc: 'Building crisp Figma design systems, expressive typography pairings, and interactive clickable flows.',
    tone: 'accent' as const,
  },
  {
    num: '03',
    title: 'Engineer & Ship',
    desc: 'Delivering responsive, scroll-choreographed code in React, Next.js, Astro & Laravel ready for production.',
    tone: 'ink' as const,
  },
];

const backgroundHighlights = [
  {
    label: 'Education',
    text: 'Information Systems at Universitas Nasional with a 3.88 / 4.00 GPA.',
  },
  {
    label: 'Real-World Delivery',
    text: 'Shipped client & enterprise products for Sagawa Group, PT Adiwarna Pratama, and PT Bolia Mitra Utama.',
  },
  {
    label: 'Design-to-Code Bridge',
    text: 'Uniting Figma design systems with React, Next.js, Astro, and Laravel engineering.',
  },
];

const philosophyPillars = [
  {
    num: '01',
    title: 'Single Discipline Mindset',
    desc: 'Visual rhythm, typography, motion timing, and maintainable code are decided together from day one.',
  },
  {
    num: '02',
    title: 'Clarity Over Noise',
    desc: 'Every component, contrast choice, and transition exists to guide the user effortlessly.',
  },
];

export default function AboutPage() {
  const { aboutData } = useAboutLogic();
  const [activeTab, setActiveTab] = useState<StoryTab>('background');
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothHero = useSpring(heroProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  // Smooth depth-recede as the rising curved light sheet glides over the hero band
  const heroScale = useTransform(smoothHero, [0, 1], [1, 0.95]);
  const heroOpacity = useTransform(smoothHero, [0, 0.85, 1], [1, 0.55, 0.35]);
  const heroY = useTransform(smoothHero, [0, 1], [0, -22]);
  const heroRadius = useTransform(smoothHero, [0, 1], [0, 32]);

  // Subtle dimensional parallax inside the hero band
  const portraitY = useTransform(smoothHero, [0, 1], [0, 20]);
  const portraitScale = useTransform(smoothHero, [0, 1], [1, 1.04]);
  const copyY = useTransform(smoothHero, [0, 1], [0, -14]);

  const tabs: { key: StoryTab; label: string }[] = [
    { key: 'background', label: 'Background' },
    { key: 'philosophy', label: 'Philosophy' },
    { key: 'toolkit', label: 'Toolkit & Focus' },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip relative bg-ink">
        {/* TOP DARK EDITORIAL HERO BAND — Compact Height + Smooth Section Transition */}
        <section ref={heroRef} className="relative z-10 bg-ink">
          <motion.div
            style={
              prefersReduced
                ? undefined
                : {
                    scale: heroScale,
                    opacity: heroOpacity,
                    y: heroY,
                    borderRadius: heroRadius,
                  }
            }
            className="cinema-stage-bg pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-8 lg:px-12 text-[#EDE8DF] origin-top overflow-hidden will-change-transform"
          >
            <div className="max-w-7xl mx-auto">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] mb-7 text-[#A39D93]"
              >
                <Link href="/" className="hover:text-[#EDE8DF] transition-colors">
                  {aboutData.breadcrumb.home}
                </Link>
                <LuChevronRight className="w-3.5 h-3.5" />
                <span className="text-[#C2A47E]">
                  {aboutData.breadcrumb.current}
                </span>
              </nav>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
                {/* Clean Rectangular Portrait Box Left */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  style={prefersReduced ? undefined : { y: portraitY }}
                  className="lg:col-span-4 flex justify-center lg:justify-start will-change-transform"
                >
                  <div className="relative w-full max-w-[300px]">
                    <div
                      aria-hidden="true"
                      className="absolute -inset-2 rounded-[26px] border border-[#C2A47E]/40"
                    />
                    <div className="relative z-10 p-2 rounded-[22px] bg-[#1B1A18] border border-[#2E2C29]">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-[16px]">
                        <motion.div
                          style={prefersReduced ? undefined : { scale: portraitScale }}
                          className="relative w-full h-full will-change-transform"
                        >
                          <Image
                            src="/Assets/Profile/Profile1.jpg"
                            alt="Farhan Rasendriya"
                            fill
                            priority
                            sizes="(max-width: 1024px) 300px, 300px"
                            className="object-cover object-top"
                          />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Monumental Copy Right */}
                <motion.div
                  style={prefersReduced ? undefined : { y: copyY }}
                  className="lg:col-span-8 will-change-transform"
                >
                  <h1 className="font-jakarta font-bold tracking-[-0.045em] leading-[0.98] text-[clamp(2.8rem,6.2vw,5.2rem)]">
                    <RevealText>
                      About{' '}
                      <span className="font-serif italic font-normal text-[#C2A47E] text-[1.08em]">
                        Me.
                      </span>
                    </RevealText>
                  </h1>

                  <motion.blockquote
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 pl-5 max-w-[38ch] border-l-[3px] border-l-[#C2A47E]"
                  >
                    <p className="font-serif italic text-[26px] sm:text-[32px] leading-[1.24] text-[#EDE8DF]">
                      {aboutData.quote.text}{' '}
                      <span className="text-[#C2A47E]">
                        {aboutData.quote.highlight}
                      </span>
                    </p>
                  </motion.blockquote>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 flex flex-wrap items-center gap-3.5"
                  >
                    <AtelierButton
                      href="/Assets/CV Farhan Rasendriya.pdf"
                      download="CV Farhan Rasendriya.pdf"
                      variant="on-dark"
                      size="lg"
                    >
                      <LuDownload className="w-4 h-4" />
                      <span>{aboutData.buttons.download}</span>
                    </AtelierButton>
                    <AtelierButton href="/contact" variant="on-dark-outline" size="lg">
                      <span>{aboutData.buttons.contact}</span>
                      <LuArrowUpRight className="w-4 h-4" />
                    </AtelierButton>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* RISING CURVED LIGHT SHEET — Tight Seamless Handoff (Zero Empty Void) */}
        <section className="section-sheet-light relative z-20 -mt-8 pt-8 sm:pt-10 pb-20 sm:pb-24">
          {/* Sheet Drag Handle */}
          <div className="flex justify-center mb-8 sm:mb-10" aria-hidden="true">
            <span className="w-16 h-1.5 rounded-full bg-line-strong" />
          </div>

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            {/* Interactive 3-Tab Story Panel + Highlighted 4-Cell Spec Bento */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 7 Cols: Tabbed Narrative Card with Structured Key Highlights */}
              <ScrollInOut distance={30} exitDistance={20} className="lg:col-span-7">
                <div className="atelier-card !rounded-[28px] p-7 sm:p-10">
                  <div
                    className="flex flex-wrap gap-2.5 pb-6 mb-7 border-b border-line"
                    role="group"
                    aria-label="About story sections"
                  >
                    {tabs.map((tab) => {
                      const active = activeTab === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setActiveTab(tab.key)}
                          className={`relative px-4 py-2 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer transition-colors border ${
                            active
                              ? 'text-accent-fg border-transparent'
                              : 'text-primary border-line-strong hover:border-[var(--accent)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="about-story-tab"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              className="absolute inset-0 rounded-full z-0 bg-accent"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {activeTab === 'background' && (
                      <motion.div
                        key="tab-bg"
                        initial={{ opacity: 0, y: 12, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.985 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-6"
                      >
                        <p className="text-[16px] sm:text-[17px] leading-[1.78] text-secondary">
                          {aboutData.description[0]}
                        </p>

                        {/* Scannable Highlight Cards so Key Points Stand Out Clearly */}
                        <div className="space-y-3">
                          {backgroundHighlights.map((item) => (
                            <div
                              key={item.label}
                              className="flex items-start gap-3.5 p-4 rounded-[18px] bg-background border border-line-strong"
                            >
                              <span className="w-6 h-6 rounded-full bg-accent text-accent-fg flex items-center justify-center shrink-0 mt-0.5">
                                <LuCheck className="w-3.5 h-3.5" />
                              </span>
                              <div className="min-w-0">
                                <span className="badge-accent inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.12em] mb-1.5">
                                  {item.label}
                                </span>
                                <p className="text-[14.5px] leading-[1.65] text-primary font-medium">
                                  {item.text}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'philosophy' && (
                      <motion.div
                        key="tab-phil"
                        initial={{ opacity: 0, y: 12, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.985 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-6"
                      >
                        <blockquote className="pl-5 border-l-[3px] border-l-[var(--accent)]">
                          <p className="font-serif italic text-3xl leading-[1.25] text-primary">
                            Great interfaces feel effortless because every pixel serves intent.
                          </p>
                        </blockquote>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {philosophyPillars.map((pillar) => (
                            <div
                              key={pillar.num}
                              className="p-5 rounded-[20px] bg-background border border-line-strong space-y-2.5"
                            >
                              <span className="badge-accent inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                                Principle {pillar.num}
                              </span>
                              <h3 className="font-jakarta font-semibold text-base text-primary">
                                {pillar.title}
                              </h3>
                              <p className="text-[14px] leading-[1.68] text-secondary">
                                {pillar.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'toolkit' && (
                      <motion.div
                        key="tab-tool"
                        initial={{ opacity: 0, y: 12, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.985 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                      >
                        {[
                          {
                            label: 'Design Systems',
                            items: ['Figma', 'Canva', 'Wireframing', 'Prototyping'],
                          },
                          {
                            label: 'Frontend Craft',
                            items: ['Next.js', 'React', 'Astro', 'TypeScript', 'Tailwind'],
                          },
                          {
                            label: 'Backend & Data',
                            items: ['Laravel', 'PHP', 'PostgreSQL', 'MySQL'],
                          },
                          {
                            label: 'Workflow & Ship',
                            items: ['GitHub', 'cPanel', 'XAMPP', 'Office Suite'],
                          },
                        ].map((group) => (
                          <div
                            key={group.label}
                            className="p-5 rounded-[20px] bg-background border border-line-strong space-y-3"
                          >
                            <span className="badge-cobalt inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                              {group.label}
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {group.items.map((item) => (
                                <span
                                  key={item}
                                  className="tag-chip px-3 py-1 rounded-full text-xs font-semibold"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollInOut>

              {/* Right 5 Cols: Crisp Highlighted 4-Cell Spec Bento */}
              <ScrollInOut distance={42} exitDistance={26} className="lg:col-span-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-[24px] p-6 bg-accent text-accent-fg transition-transform duration-300 hover:-translate-y-1 shadow-gallery">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] opacity-85">
                      Academic GPA
                    </span>
                    <div className="font-serif text-5xl leading-none mt-2">
                      <CountUpNumber value={aboutData.gpaBadge.value} />
                    </div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] opacity-80 mt-2">
                      / 4.00 · UNAS
                    </span>
                  </div>

                  <div className="rounded-[24px] p-6 bg-primary text-background transition-transform duration-300 hover:-translate-y-1 shadow-gallery">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] opacity-80">
                      Experience
                    </span>
                    <div className="font-serif text-5xl leading-none mt-2">
                      <CountUpNumber value={aboutData.experienceBadge.value} />
                    </div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] opacity-75 mt-2">
                      Years Shipping
                    </span>
                  </div>

                  {aboutData.personalDetails.items.slice(0, 4).map((item, idx) => (
                    <div
                      key={item.label}
                      className="atelier-card !rounded-[22px] p-5 flex flex-col justify-between gap-2.5"
                    >
                      <span
                        className={`inline-block w-fit px-2.5 py-0.5 rounded-full font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] ${
                          idx % 2 === 0 ? 'badge-cobalt' : 'badge-accent'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="block text-[14.5px] font-semibold leading-snug text-primary">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollInOut>
            </div>

            {/* Clean Architectural Divider + Horizontal 3-Step Craft Strip */}
            <div className="mt-16 sm:mt-20">
              <ScrollInOut distance={28} exitDistance={18}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                  <div>
                    <span className="badge-cobalt inline-block px-3 py-1 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] mb-3">
                      How I Work
                    </span>
                    <h2 className="font-jakarta font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-primary">
                      From idea to <span className="font-serif italic font-normal">production.</span>
                    </h2>
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-secondary">
                    03 · Studio Process
                  </span>
                </div>
                <DrawLine className="mb-10" color="var(--border-strong)" />
              </ScrollInOut>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {processSteps.map((step, idx) => (
                  <ScrollInOut
                    key={step.num}
                    distance={28 + idx * 12}
                    exitDistance={18 + idx * 6}
                    innerClassName="h-full"
                  >
                    <div
                      className={`rounded-[26px] p-7 sm:p-8 flex flex-col justify-between min-h-[240px] h-full transition-transform duration-300 hover:-translate-y-1.5 ${
                        step.tone === 'cobalt'
                          ? 'bg-accent text-accent-fg'
                          : step.tone === 'accent'
                            ? 'atelier-card !rounded-[26px] text-primary'
                            : 'bg-ink text-[#EDE8DF] border border-[#2E2C29]'
                      }`}
                    >
                      <span className="font-serif italic text-6xl leading-none opacity-90">
                        {step.num}
                      </span>
                      <div className="mt-6">
                        <h3 className="font-jakarta font-semibold text-xl tracking-[-0.02em]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-[1.68] opacity-80">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollInOut>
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
