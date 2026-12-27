'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LuCopy, LuCheck, LuSend, LuArrowUpRight, LuMail } from 'react-icons/lu';
import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp } from 'react-icons/fa6';
import { Navbar, Footer } from '@/components/layout';
import { useContactForm, CONTACT_INFO } from '@/logic/Logic_contactPage';
import { AtelierButton, LiveJakartaClock, RevealText } from '@/components/ui';

const scopeOptions = [
  'UI/UX Design',
  'Front-end Build',
  'Full-Stack System',
  'Full-Time Role',
];

export default function ContactPage() {
  const {
    formData,
    formState,
    handleInputChange,
    handleSubmit,
    isFormValid,
    contactPageData,
  } = useContactForm();

  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const [selectedScope, setSelectedScope] = useState<string>('');

  const handleCopy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const applyScope = (scope: string) => {
    setSelectedScope(scope);
    const syntheticEvent = {
      target: { name: 'subject', value: `${scope} Inquiry` },
    } as React.ChangeEvent<HTMLInputElement>;
    handleInputChange(syntheticEvent);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 relative bg-background">
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 pb-24 sm:pb-32">
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] mb-4 text-cobalt">
              Contact &amp; Inquiries
            </p>
            <h1 className="font-jakarta font-bold tracking-[-0.045em] leading-[0.98] text-[clamp(2.6rem,6vw,5.2rem)] text-primary">
              <RevealText>
                Let&apos;s build something{' '}
                <span className="font-serif italic font-normal text-cobalt text-[1.08em]">
                  remarkable.
                </span>
              </RevealText>
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.7] max-w-[56ch] text-secondary">
              {contactPageData.subtitle}
            </p>
          </div>

          {/* NEW TOP ROW: 3-Card Quick-Connect Bento */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {/* Tile 1: Warm Bronze WhatsApp Direct */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48 }}
              className="rounded-[26px] p-6 sm:p-7 flex flex-col justify-between min-h-[190px] shadow-gallery-hover transition-transform duration-300 hover:-translate-y-1.5 bg-accent text-accent-fg"
            >
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-full bg-[#FAF8F4]/20 dark:bg-[#111110]/15 flex items-center justify-center">
                  <FaWhatsapp className="w-5 h-5" />
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.whatsappDisplay, 'phone')}
                  aria-label="Copy WhatsApp number"
                  className="w-9 h-9 rounded-full bg-[#FAF8F4]/20 hover:bg-[#FAF8F4]/30 dark:bg-[#111110]/15 dark:hover:bg-[#111110]/25 flex items-center justify-center cursor-pointer transition-colors"
                >
                  {copiedKey === 'phone' ? (
                    <LuCheck className="w-4 h-4" />
                  ) : (
                    <LuCopy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="mt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                  WhatsApp Direct
                </span>
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 font-jakarta font-semibold text-lg flex items-center gap-1.5 hover:opacity-90"
                >
                  <span>{CONTACT_INFO.whatsappDisplay}</span>
                  <LuArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Tile 2: Warm Obsidian Email Direct */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06 }}
              className="rounded-[26px] p-6 sm:p-7 cinema-stage-bg border border-[#2E2C29] flex flex-col justify-between min-h-[190px] shadow-gallery-hover transition-transform duration-300 hover:-translate-y-1.5 text-[#EDE8DF]"
            >
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-full bg-[#EDE8DF]/10 flex items-center justify-center">
                  <LuMail className="w-5 h-5" />
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                  aria-label="Copy email address"
                  className="w-9 h-9 rounded-full bg-[#EDE8DF]/10 hover:bg-[#C2A47E] hover:text-[#111110] flex items-center justify-center cursor-pointer transition-colors"
                >
                  {copiedKey === 'email' ? (
                    <LuCheck className="w-4 h-4" />
                  ) : (
                    <LuCopy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="mt-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A39D93]">
                  Email Direct
                </span>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="mt-1 block font-jakarta font-semibold text-[15px] sm:text-base break-all hover:text-[#C2A47E] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </motion.div>

            {/* Tile 3: Porcelain Live Status & Socials */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12 }}
              className="atelier-card !rounded-[26px] p-6 sm:p-7 flex flex-col justify-between min-h-[190px]"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.12em] bg-emerald-soft text-emerald">
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-emerald" />
                  {CONTACT_INFO.responseTime}
                </span>
                <LiveJakartaClock className="block mt-3 text-[var(--text-primary)]" />
              </div>

              <div className="mt-5 flex items-center gap-2">
                {[
                  { href: CONTACT_INFO.github, icon: FaGithub, label: 'GitHub' },
                  { href: CONTACT_INFO.linkedin, icon: FaLinkedinIn, label: 'LinkedIn' },
                  { href: CONTACT_INFO.instagram, icon: FaInstagram, label: 'Instagram' },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="atelier-btn-icon w-10 h-10 rounded-full flex items-center justify-center"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* NEW BOTTOM ROW: Interactive Scope-Picker Inquiry Studio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="atelier-card !rounded-[28px] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            {/* Left 4 Cols: Quick Scope Selector */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-cobalt">
                  Project Scope
                </span>
                <h2 className="font-jakarta font-bold text-2xl tracking-[-0.025em] mt-2 text-primary">
                  What are we building?
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-secondary">
                  Pick a focus to pre-fill the subject line, or type your own details on the right.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {scopeOptions.map((scope) => {
                    const active = selectedScope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => applyScope(scope)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-all duration-200 hover:-translate-y-0.5 border ${active
                            ? 'bg-accent text-accent-fg border-accent'
                            : 'bg-background text-primary border-line'
                          }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="hidden lg:block mt-8 text-xs leading-relaxed text-muted">
                {contactPageData.helperText}
              </p>
            </div>

            {/* Right 8 Cols: Inquiry Form */}
            <div className="lg:col-span-8">
              {formState.isSuccess && (
                <div className="mb-6 px-4 py-3 rounded-[14px] text-sm font-medium bg-emerald-soft text-emerald border border-emerald">
                  WhatsApp is opening with your formatted message ready to send.
                </div>
              )}

              {formState.error && (
                <div className="mb-6 px-4 py-3 rounded-[14px] text-sm font-medium bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/35">
                  {formState.error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {contactPageData.formFields.slice(0, 2).map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="block font-mono text-[10.5px] uppercase tracking-[0.14em] mb-2 text-muted"
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        name={field.id}
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={formData[field.id]}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 text-[15px] font-medium rounded-[14px] border border-line bg-background text-primary transition-all duration-200 focus:border-[var(--cobalt)] focus:ring-2 focus:ring-[var(--cobalt-soft)] outline-none"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.14em] mb-2 text-muted"
                  >
                    {contactPageData.formFields[2].label}
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder={contactPageData.formFields[2].placeholder}
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 text-[15px] font-medium rounded-[14px] border border-line bg-background text-primary transition-all duration-200 focus:border-[var(--cobalt)] focus:ring-2 focus:ring-[var(--cobalt-soft)] outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.14em] mb-2 text-muted"
                  >
                    {contactPageData.formFields[3].label}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder={contactPageData.formFields[3].placeholder}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 text-[15px] font-medium rounded-[14px] border border-line bg-background text-primary resize-y transition-all duration-200 focus:border-[var(--cobalt)] focus:ring-2 focus:ring-[var(--cobalt-soft)] outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <AtelierButton
                    type="submit"
                    disabled={formState.isSubmitting}
                    variant={isFormValid ? 'accent' : 'cobalt'}
                    size="lg"
                  >
                    <span>
                      {formState.isSubmitting
                        ? 'Opening WhatsApp...'
                        : contactPageData.buttonText}
                    </span>
                    <LuSend className="w-4 h-4" />
                  </AtelierButton>

                  <p className="lg:hidden text-xs text-muted">
                    {contactPageData.helperText}
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
