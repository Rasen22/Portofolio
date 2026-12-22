'use client';

import Link from 'next/link';
import { LuArrowUp, LuArrowUpRight, LuMapPin, LuMail } from 'react-icons/lu';
import { useFooterLogic, socialLinks, footerNavLinks } from '@/logic/Logic_footer';
import { CONTACT_INFO } from '@/logic/Logic_contactPage';

export default function Footer() {
  const { currentYear, footerData } = useFooterLogic();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden mt-auto"
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
      }}
    >
      {/* Pattern Background: Concentric Studio Arcs */}
      <div
        aria-hidden="true"
        className="pattern-arcs absolute inset-0 pointer-events-none opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[620px] h-[260px] rounded-full blur-[120px] opacity-25"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-10">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          {/* Brand + Heading */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center font-poppins font-extrabold text-[11px]"
                style={{ background: 'var(--accent)', color: '#070A14' }}
              >
                FR
              </span>
              <span className="font-poppins font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                Farhan Rasendriya
              </span>
            </div>
            <h3
              className="font-poppins font-bold tracking-[-0.035em] leading-[1.08] max-w-md"
              style={{
                fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                color: 'var(--text-primary)',
              }}
            >
              {footerData.socialTitle}
            </h3>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed max-w-md" style={{ color: 'var(--text-muted)' }}>
              UI/UX Designer &amp; Front-end Developer crafting smooth, human-centered digital products from Jakarta Selatan.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              Navigation
            </p>
            <ul className="space-y-2.5 list-none m-0 p-0">
              {footerNavLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 hover:text-[var(--accent)] group"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span>{item.name}</span>
                    <LuArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Social Icons */}
          <div className="lg:col-span-3">
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] mb-4"
              style={{ color: 'var(--accent)' }}
            >
              Direct Contact
            </p>
            <div className="space-y-2.5 mb-6">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 text-sm transition-colors hover:text-[var(--accent)] break-all"
                style={{ color: 'var(--text-secondary)' }}
              >
                <LuMail className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <span>{CONTACT_INFO.email}</span>
              </a>
              <p className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                <LuMapPin className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <span>{CONTACT_INFO.location}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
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
                    className="btn-icon w-11 h-11 rounded-2xl flex items-center justify-center"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
            © {currentYear} {footerData.copyrightName}. Designed &amp; built with precision.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-secondary inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
          >
            Back to Top
            <LuArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
