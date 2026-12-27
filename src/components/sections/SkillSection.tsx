'use client';

import { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { skillData, type SkillItem } from '@/logic/Logic_skill';
import {
  EditorialSectionHead,
  ScrollExpandStage,
  VelocityMarquee,
} from '@/components/ui';

type FilterKey = 'all' | 'web' | 'design';

interface TaggedSkill extends SkillItem {
  group: 'web' | 'design';
  groupLabel: string;
}

export default function SkillSection() {
  const watermarkRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: watermarkRef,
    offset: ['start end', 'end start'],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-8%', '10%']);

  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [inspectedSkill, setInspectedSkill] = useState<TaggedSkill | null>(null);

  const allSkills = useMemo<TaggedSkill[]>(() => {
    const [webCat, designCat] = skillData.categories;
    return [
      ...(webCat?.skills ?? []).map((s) => ({
        ...s,
        group: 'web' as const,
        groupLabel: webCat.title,
      })),
      ...(designCat?.skills ?? []).map((s) => ({
        ...s,
        group: 'design' as const,
        groupLabel: designCat.title,
      })),
    ];
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeFilter === 'all') return allSkills;
    return allSkills.filter((s) => s.group === activeFilter);
  }, [activeFilter, allSkills]);

  const webCount = allSkills.filter((s) => s.group === 'web').length;
  const designCount = allSkills.filter((s) => s.group === 'design').length;

  const tabs: { key: FilterKey; label: string; count: number }[] = [
    { key: 'all', label: 'All Stack', count: allSkills.length },
    { key: 'web', label: 'Web Dev', count: webCount },
    { key: 'design', label: 'Design & Docs', count: designCount },
  ];

  return (
    <ScrollExpandStage
      id="skills"
      endRadius={0}
      className="relative z-20 pt-8"
      innerClassName="pt-24 sm:pt-32 ink-texture bg-ink text-on-ink"
    >
      {/* Oversized Scroll-Scrubbed Parallax Ghost Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 left-0 right-0 overflow-hidden"
      >
        <motion.div
          style={{ x: watermarkX }}
          className="font-jakarta font-extrabold uppercase tracking-[-0.05em] whitespace-nowrap leading-none text-outline-ghost will-change-transform"
        >
          <span className="text-[clamp(5.5rem,15vw,13rem)]">
            CAPABILITIES · STACK · CRAFT ·
          </span>
        </motion.div>
      </div>

      {/* NEW 12-Column Interactive Capabilities Matrix */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Header + Category Tabs + Live Tool Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <EditorialSectionHead
              index="02"
              eyebrow="Capabilities & Stack"
              title="Tools behind the"
              italicWord="craft."
              subtitle="Filter by discipline or hover any tool tile to inspect where it fits in my workflow."
              onDark
            />

            {/* Interactive Category Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter skills by discipline"
            >
              {tabs.map((tab) => {
                const active = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setActiveFilter(tab.key);
                      setInspectedSkill(null);
                    }}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors border ${
                      active
                        ? 'text-[#111110] border-transparent'
                        : 'text-[#A39D93] border-[#2E2C29] hover:text-[#EDE8DF]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full z-0 bg-[#C2A47E]"
                      />
                    )}
                    <span className="relative z-10">
                      {tab.label} · {String(tab.count).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Tool Inspector Card */}
            <div className="rounded-[24px] p-6 bg-[#1B1A18] border border-[#2E2C29]">
              <AnimatePresence mode="wait">
                {inspectedSkill ? (
                  <motion.div
                    key={inspectedSkill.name}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-4"
                  >
                    <div
                      className={`w-14 h-14 rounded-[16px] flex items-center justify-center shrink-0 border border-[#2E2C29] ${
                        inspectedSkill.lightWell ? 'bg-[#EDE8DF]' : 'bg-[#EDE8DF]/[0.08]'
                      }`}
                    >
                      <div className="relative w-8 h-8">
                        <Image
                          src={inspectedSkill.icon}
                          alt={inspectedSkill.name}
                          fill
                          sizes="32px"
                          loading="eager"
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#C2A47E]">
                        {inspectedSkill.groupLabel}
                      </span>
                      <p className="font-jakarta font-semibold text-xl text-[#EDE8DF] mt-0.5 truncate">
                        {inspectedSkill.name}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default-inspector"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A39D93]">
                      Active Stack Summary
                    </span>
                    <div className="mt-3 flex items-baseline gap-6">
                      <div>
                        <span className="font-serif italic text-4xl text-[#EDE8DF]">
                          {allSkills.length}
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#A39D93]">
                          Total Tools
                        </span>
                      </div>
                      <div>
                        <span className="font-serif italic text-4xl text-[#C2A47E]">
                          {webCount}
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#A39D93]">
                          Web &amp; DB
                        </span>
                      </div>
                      <div>
                        <span className="font-serif italic text-4xl text-[#EDE8DF]">
                          {designCount}
                        </span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#A39D93]">
                          Design &amp; Docs
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Interactive Tool Matrix Grid */}
          <motion.div
            layout
            className="lg:col-span-7 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3.5"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => {
                const isSelected = inspectedSkill?.name === skill.name;
                return (
                  <motion.button
                    key={`${skill.group}-${skill.name}`}
                    layout
                    type="button"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={() => setInspectedSkill(skill)}
                    onClick={() => setInspectedSkill(skill)}
                    className={`group/tile flex flex-col items-center justify-center gap-3 p-4 rounded-[20px] cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1.5 border ${
                      isSelected
                        ? 'bg-[#C2A47E]/[0.16] border-[#C2A47E]/55'
                        : 'bg-[#1B1A18] border-[#2E2C29]'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-[14px] flex items-center justify-center transition-transform duration-300 group-hover/tile:scale-105 border ${
                        skill.lightWell
                          ? 'bg-[#EDE8DF] border-[#EDE8DF]/[0.85]'
                          : 'bg-[#EDE8DF]/[0.06] border-[#2E2C29]'
                      }`}
                    >
                      <div className="relative w-7 h-7">
                        <Image
                          src={skill.icon}
                          alt={skill.name}
                          fill
                          sizes="28px"
                          loading="eager"
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#A39D93] group-hover/tile:text-[#EDE8DF] text-center leading-tight">
                      {skill.name}
                    </span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Slim Bottom Scroll-Velocity Name Ticker */}
      <div
        className="relative z-10 py-4 border-t border-[#2E2C29]"
        aria-hidden="true"
      >
        <VelocityMarquee baseVelocity={-1.9}>
          {allSkills.map((skill) => (
            <span
              key={`rim-${skill.name}`}
              className="inline-flex items-center gap-6 mr-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#A39D93]"
            >
              <span>{skill.name}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  skill.group === 'web' ? 'bg-[#C2A47E]' : 'bg-[#EDE8DF]/40'
                }`}
              />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </ScrollExpandStage>
  );
}
