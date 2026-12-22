'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LuArrowRight, LuAward, LuCode, LuPalette, LuDatabase } from 'react-icons/lu';
import { aboutMeData } from '@/logic/Logic_aboutMe';
import { SectionHeader } from '@/components/ui';

const pillarIcons = [LuPalette, LuCode, LuDatabase];

export default function AboutMeSection() {
  return (
    <section
      id="about-me"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      {/* Mixed Pattern Layer 2: Dot-Matrix Constellation */}
      <div
        aria-hidden="true"
        className="pattern-dots absolute inset-0 pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left: Layered Tilted Editorial Portrait (Desain D Inspired) */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[380px] group">
              {/* Tilted Offset Accent Card */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[2rem] translate-x-4 translate-y-4 rotate-[3.5deg] transition-transform duration-500 ease-out group-hover:rotate-[1deg] group-hover:translate-x-2 group-hover:translate-y-2"
                style={{ background: 'var(--accent)' }}
              />

              {/* Tilted Foreground Image */}
              <div
                className="relative aspect-square rounded-[2rem] overflow-hidden -rotate-[2.5deg] transition-transform duration-500 ease-out group-hover:rotate-0 shadow-studio"
                style={{
                  background: 'var(--bg-card-solid)',
                  border: '2px solid var(--bg-primary)',
                }}
              >
                <Image
                  src={aboutMeData.image}
                  alt="Farhan Rasendriya portrait"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Floating Academic Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -right-3 sm:-right-6 glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 z-20"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <LuAward className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-poppins font-bold text-sm leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {aboutMeData.badge}
                  </p>
                  <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {aboutMeData.badgeSub}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative & Highlight Pillars */}
          <div className="lg:col-span-7">
            <SectionHeader
              index={aboutMeData.index}
              eyebrow={aboutMeData.eyebrow}
              title={aboutMeData.title}
              highlight={aboutMeData.highlight}
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-base sm:text-[17px] leading-[1.78] max-w-2xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              {aboutMeData.description}
            </motion.p>

            {/* 3 Micro-Pillar Cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {aboutMeData.highlights.map((item, idx) => {
                const Icon = pillarIcons[idx];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.5, delay: 0.15 + idx * 0.08 }}
                    className="card-popup rounded-2xl p-4"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: 'var(--cobalt-soft)', color: 'var(--accent)' }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <p className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      {item.label}
                    </p>
                    <p className="font-poppins font-bold text-sm mt-0.5" style={{ color: 'var(--text-primary)' }}>
                      {item.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Dual CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-9 flex flex-wrap gap-3.5"
            >
              {aboutMeData.buttons.map((btn) => (
                <Link
                  key={btn.label}
                  href={btn.href}
                  className={`${
                    btn.variant === 'primary' ? 'btn-primary' : 'btn-secondary'
                  } inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold`}
                >
                  <span>{btn.label}</span>
                  <LuArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
