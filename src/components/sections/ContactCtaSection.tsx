'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { LuArrowRight, LuMail, LuZap, LuShieldCheck, LuSparkles, LuGraduationCap } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import { CONTACT_INFO } from '@/logic/Logic_contactPage';

const trustBadges = [
  { icon: LuZap, label: 'Reply in 24h' },
  { icon: LuShieldCheck, label: 'No spam, ever' },
  { icon: LuSparkles, label: 'Available for Freelance & Full-Time' },
  { icon: LuGraduationCap, label: 'GPA 3.88 / 4.00' },
];

export default function ContactCtaSection() {
  return (
    <section
      id="contact-cta"
      className="relative py-24 sm:py-28 overflow-hidden"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] px-6 py-16 sm:px-14 sm:py-20 text-center"
          style={{
            background: 'linear-gradient(135deg, #1B3A8C 0%, #0D1635 55%, #070A14 100%)',
            border: '1px solid rgba(245, 239, 230, 0.16)',
            boxShadow: '0 30px 80px -20px rgba(27, 58, 140, 0.45)',
          }}
        >
          {/* Mixed Pattern Layer 4: Concentric Studio Arcs */}
          <div
            aria-hidden="true"
            className="pattern-arcs absolute inset-0 pointer-events-none opacity-60"
            style={{
              backgroundImage:
                'repeating-radial-gradient(circle at 50% 100%, transparent 0px, transparent 58px, rgba(245,239,230,0.08) 58px, rgba(245,239,230,0.08) 59.5px)',
            }}
          />
          {/* Electric Orange Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full blur-[110px] opacity-35"
            style={{ background: '#FF7A30' }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] bg-[#FF7A30]/15 text-[#FFB070] border border-[#FF7A30]/40">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A30] animate-pulse" />
              04 {'//'} Collaboration
            </span>

            <h2
              className="font-poppins font-bold tracking-[-0.04em] leading-[1.06] text-[#F5EFE6]"
              style={{ fontSize: 'clamp(2.1rem, 5.2vw, 3.85rem)' }}
            >
              Interested in working together?{' '}
              <span className="text-gradient-accent">Let&apos;s talk.</span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#C6CBDB] leading-relaxed max-w-xl mx-auto">
              I&apos;m open for freelance web projects, UI/UX partnerships, and full-time roles. Tell me what you&apos;re building and I&apos;ll get back to you promptly.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold"
              >
                <FaWhatsapp className="w-4 h-4" />
                Chat on WhatsApp
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="btn-banner-light inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold"
              >
                <LuMail className="w-4 h-4" />
                Send Email
              </a>

              <Link
                href="/contact"
                className="btn-banner-outline inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-bold"
              >
                Open Contact Form
                <LuArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust Pills (Desain B/C/D Signature) */}
            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap justify-center gap-2.5">
              {trustBadges.map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-[#E6E8F2] bg-white/[0.06] border border-white/15 backdrop-blur-sm"
                  >
                    <Icon className="w-3.5 h-3.5 text-[#FF7A30]" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
