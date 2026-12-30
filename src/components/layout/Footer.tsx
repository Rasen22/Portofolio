'use client';

import Link from 'next/link';
import { LuArrowUp } from 'react-icons/lu';
import { useFooterLogic, socialLinks, footerNavLinks } from '@/logic/Logic_footer';
import { CONTACT_INFO } from '@/logic/Logic_contactPage';
import { AtelierButton, LiveJakartaClock } from '@/components/ui/InteractivePrimitives';
import { useSmoothScroll } from '@/components/ui/SmoothScrollProvider';

export default function Footer() {
  const { currentYear, footerData } = useFooterLogic();
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative overflow-hidden mt-auto z-30 bg-ink text-on-ink">
      {/* Subtle architectural cobalt glow at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[78%] h-36 opacity-35 footer-top-glow"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-8">
        {/* Compact Top Directory Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 items-start border-b border-line-ink">
          <div className="md:col-span-5">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A39D93] mb-3.5">
              Navigation
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5">
              {footerNavLinks.map((item, idx) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-[#EDE8DF] transition-colors hover:text-[#C2A47E]"
                >
                  <span className="font-mono text-[10px] opacity-40">0{idx + 1}</span>
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A39D93] mb-3.5">
              Social Channels
            </p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel={social.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    title={social.name}
                    className="atelier-btn-icon-dark w-10 h-10 rounded-full flex items-center justify-center"
                  >
                    <Icon className="w-[16px] h-[16px]" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-3 md:text-right flex flex-col md:items-end gap-3">
            <LiveJakartaClock className="text-[#A39D93]" />
            <p className="text-xs text-[#EDE8DF]/80">{CONTACT_INFO.email}</p>
            <AtelierButton onClick={() => scrollTo(0)} variant="on-dark-outline" size="sm">
              <span>Back to top</span>
              <LuArrowUp className="w-3.5 h-3.5" />
            </AtelierButton>
          </div>
        </div>

        {/* Copyright Baseline */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#A39D93]">
          <span>
            © {currentYear} {footerData.copyrightName}
          </span>
          <span>UI/UX Designer &amp; Front-end Developer · Jakarta, ID</span>
        </div>
      </div>
    </footer>
  );
}
