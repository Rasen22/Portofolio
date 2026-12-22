'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { skillData, type SkillCategory, type SkillItem } from '@/logic/Logic_skill';
import { SectionHeader } from '@/components/ui';

function SkillBadge({ skill }: { skill: SkillItem }) {
  return (
    <div className="flex flex-col items-center gap-3 mr-5 sm:mr-6 shrink-0 group/skill select-none">
      <div
        className="w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] rounded-[22px] flex items-center justify-center transition-all duration-250 ease-out group-hover/skill:-translate-y-2 group-hover/skill:scale-105 group-hover/skill:shadow-glow-accent"
        style={{
          background: skill.lightWell ? '#F5EFE6' : 'var(--bg-card)',
          border: `1.5px solid ${skill.lightWell ? 'rgba(255,255,255,0.3)' : 'var(--border-strong)'}`,
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <div className="relative w-10 h-10 sm:w-11 sm:h-11 transition-transform duration-300 group-hover/skill:scale-110">
          <Image
            src={skill.icon}
            alt={skill.name}
            fill
            sizes="44px"
            className="object-contain"
          />
        </div>
      </div>
      <span
        className="text-[11px] font-mono font-semibold tracking-[0.1em] uppercase transition-colors duration-200 group-hover/skill:text-[var(--accent)]"
        style={{ color: 'var(--text-secondary)' }}
      >
        {skill.name}
      </span>
    </div>
  );
}

function SkillMarqueeRow({ category, reverse }: { category: SkillCategory; reverse: boolean }) {
  // Duplicate items twice (2x2 for smooth seamless -50% translate loop)
  const items = [...category.skills, ...category.skills, ...category.skills, ...category.skills];

  return (
    <div className="space-y-6">
      <div className="text-center px-4">
        <h3
          className="font-poppins font-bold text-sm sm:text-base tracking-wide uppercase"
          style={{ color: 'var(--text-primary)' }}
        >
          {category.title}
        </h3>
        <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          {category.subtitle}
        </p>
      </div>

      <div className="marquee-wrap marquee-mask overflow-hidden py-4">
        <div className={reverse ? 'marquee-track-reverse' : 'marquee-track'}>
          {items.map((skill, idx) => (
            <SkillBadge key={`${category.title}-${skill.name}-${idx}`} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SkillSection() {
  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Mixed Pattern Layer 3: Technical Diagonal Micro-Hatching */}
      <div
        aria-hidden="true"
        className="pattern-diagonal absolute inset-0 pointer-events-none"
      />
      {/* Subtle Dual Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-10 -translate-y-1/2 w-[360px] h-[360px] rounded-full blur-[130px] opacity-20"
        style={{ background: 'var(--cobalt)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-10 -translate-y-1/2 w-[340px] h-[340px] rounded-full blur-[130px] opacity-15"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index={skillData.index}
          eyebrow={skillData.badge}
          title={skillData.title}
          highlight={skillData.highlight}
          subtitle={skillData.subtitle}
          align="center"
          className="mb-16"
        />
      </div>

      {/* Full-Width Dual Counter-Scrolling Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 space-y-14"
      >
        {skillData.categories.map((category, idx) => (
          <SkillMarqueeRow
            key={category.title}
            category={category}
            reverse={idx % 2 === 1}
          />
        ))}
      </motion.div>

      <p
        className="relative z-10 mt-10 text-center text-[11px] font-mono uppercase tracking-[0.18em]"
        style={{ color: 'var(--text-muted)' }}
      >
        Hover any row to pause &amp; inspect
      </p>
    </section>
  );
}
