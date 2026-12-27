'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LuArrowUpRight, LuMail, LuCopy, LuCheck, LuMessageSquare } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa6';
import { CONTACT_INFO } from '@/logic/Logic_contactPage';
import {
  AtelierButton,
  LiveJakartaClock,
  ScrollExpandStage,
} from '@/components/ui';

export default function ContactCtaSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <ScrollExpandStage
      id="contact-cta"
      endRadius={32}
      className="relative z-30 py-14 sm:py-20 px-4 sm:px-6 lg:px-10"
      innerClassName="max-w-7xl mx-auto cinema-stage-bg border border-[#2E2C29]"
    >
      {/* NEW Asymmetric 12-Col Studio Invitation + Kickoff Card */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 p-6 sm:p-12 lg:p-16 items-stretch">
        {/* Left 7 Cols: Monumental Headline + Direct Channel Ledger Rows */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-3 mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A39D93]">
              <span className="h-px w-6 bg-[#C2A47E]" />
              <span>04 · Collaboration</span>
            </div>

            <motion.h2
              initial={{ y: 16 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-jakarta font-bold tracking-[-0.04em] leading-[1.03] text-[#EDE8DF] text-[clamp(2.2rem,4.6vw,3.85rem)]"
            >
              Ready to build your next{' '}
              <span className="font-serif italic font-normal text-[#C2A47E] text-[1.12em]">
                flagship product?
              </span>
            </motion.h2>

            <p className="mt-5 text-[15.5px] sm:text-[17px] text-[#A39D93] leading-[1.7] max-w-[48ch]">
              Choose the fastest way to reach out — direct WhatsApp chat, email, or a detailed project brief.
            </p>
          </div>

          {/* 3 Full-Width Interactive Channel Ledger Rows */}
          <div className="mt-9 divide-y divide-[#2E2C29] border-t border-b border-[#2E2C29]">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-4 transition-all duration-300 hover:pl-3"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 rounded-full flex items-center justify-center bg-[#C2A47E] text-[#111110] shrink-0">
                  <FaWhatsapp className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39D93]">
                    WhatsApp Direct
                  </span>
                  <span className="block font-jakarta font-medium text-[#EDE8DF] text-base sm:text-lg truncate">
                    {CONTACT_INFO.whatsappDisplay}
                  </span>
                </div>
              </div>
              <LuArrowUpRight className="w-5 h-5 text-[#A39D93] transition-all duration-300 group-hover:text-[#C2A47E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group flex items-center justify-between gap-4 py-4 transition-all duration-300 hover:pl-3"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 rounded-full flex items-center justify-center bg-[#1B1A18] border border-[#C2A47E]/45 text-[#C2A47E] shrink-0">
                  <LuMail className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39D93]">
                    Email Direct
                  </span>
                  <span className="block font-jakarta font-medium text-[#EDE8DF] text-base sm:text-lg truncate">
                    {CONTACT_INFO.email}
                  </span>
                </div>
              </div>
              <LuArrowUpRight className="w-5 h-5 text-[#A39D93] transition-all duration-300 group-hover:text-[#C2A47E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </a>

            <Link
              href="/contact"
              className="group flex items-center justify-between gap-4 py-4 transition-all duration-300 hover:pl-3"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-10 h-10 rounded-full flex items-center justify-center bg-[#EDE8DF]/10 text-[#EDE8DF] shrink-0">
                  <LuMessageSquare className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39D93]">
                    Interactive Brief
                  </span>
                  <span className="block font-jakarta font-medium text-[#EDE8DF] text-base sm:text-lg">
                    Open Project Inquiry Form
                  </span>
                </div>
              </div>
              <LuArrowUpRight className="w-5 h-5 text-[#A39D93] transition-all duration-300 group-hover:text-[#EDE8DF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Right 5 Cols: Elevated Project Kickoff Studio Card */}
        <div className="lg:col-span-5 rounded-[26px] p-7 sm:p-8 flex flex-col justify-between bg-[#1B1A18] border border-[#C2A47E]/[0.32]">
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#A9BBA9]/15 text-[#A9BBA9] border border-[#A9BBA9]/35">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A9BBA9] animate-pulse" />
                Available Now
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39D93]">
                &lt; 24h Reply
              </span>
            </div>

            <h3 className="font-jakarta font-semibold text-2xl text-[#EDE8DF] tracking-[-0.025em]">
              Project Kickoff Studio
            </h3>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#A39D93]">
              Based in Jakarta Selatan, working comfortably with startups, agencies, and product teams across Indonesia and globally.
            </p>

            <div className="mt-6 pt-5 space-y-2 border-t border-[#2E2C29]">
              <LiveJakartaClock className="text-[#EDE8DF] block" />
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#A39D93]">
                Freelance · Contract · Full-Time
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <AtelierButton href="/contact" variant="on-dark" size="lg" className="w-full">
              <span>Start a Project</span>
              <LuArrowUpRight className="w-4 h-4" />
            </AtelierButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="atelier-btn-icon-dark w-full py-3 px-5 rounded-full inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-[0.12em] cursor-pointer"
            >
              {copied ? (
                <>
                  <LuCheck className="w-4 h-4 text-[#A9BBA9]" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <LuCopy className="w-4 h-4" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </ScrollExpandStage>
  );
}
