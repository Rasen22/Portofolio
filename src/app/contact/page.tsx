'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LuMail,
  LuMapPin,
  LuClock,
  LuCopy,
  LuCheck,
  LuSend,
  LuArrowUpRight,
} from 'react-icons/lu';
import { FaWhatsapp, FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import { Navbar, Footer } from '@/components/layout';
import { useContactForm, CONTACT_INFO } from '@/logic/Logic_contactPage';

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

  const handleCopy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <div
          aria-hidden="true"
          className="pattern-grid absolute inset-x-0 top-0 h-[560px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[130px] opacity-25"
          style={{ background: 'var(--cobalt)' }}
        />

        <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-36">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mb-14"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-[11px] font-mono font-semibold uppercase tracking-[0.16em]"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--accent-border)',
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              {contactPageData.index} {'//'} {contactPageData.eyebrow}
            </span>

            <h1
              className="font-poppins font-bold tracking-[-0.04em] leading-[1.04]"
              style={{
                fontSize: 'clamp(2.4rem, 5.4vw, 4.1rem)',
                color: 'var(--text-primary)',
              }}
            >
              {contactPageData.title}{' '}
              <span className="text-gradient-accent font-light">{contactPageData.highlight}</span>
            </h1>

            <p className="mt-4 text-base sm:text-[17px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {contactPageData.subtitle}
            </p>
          </motion.div>

          {/* Split Studio Grid (Desain C + D Fusion) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Contact Panel */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="lg:col-span-5 rounded-[30px] p-7 sm:p-8 relative overflow-hidden"
              style={{
                background: 'linear-gradient(155deg, #1B3A8C 0%, #0D1635 60%, #070A14 100%)',
                border: '1px solid rgba(245, 239, 230, 0.16)',
                boxShadow: '0 24px 60px -15px rgba(27, 58, 140, 0.38)',
              }}
            >
              <div
                aria-hidden="true"
                className="pattern-arcs absolute inset-0 pointer-events-none opacity-45"
                style={{
                  backgroundImage:
                    'repeating-radial-gradient(circle at 50% 100%, transparent 0px, transparent 48px, rgba(245,239,230,0.08) 48px, rgba(245,239,230,0.08) 49.5px)',
                }}
              />

              <div className="relative z-10 divide-y divide-white/15">
                {/* WhatsApp */}
                <div className="pb-5">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#FFB070] mb-1.5">
                    WhatsApp
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-poppins text-lg sm:text-xl font-semibold text-[#F5EFE6] hover:text-[#FF7A30] transition-colors inline-flex items-center gap-2"
                    >
                      <FaWhatsapp className="w-4 h-4 text-[#FF7A30]" />
                      {CONTACT_INFO.whatsappDisplay}
                      <LuArrowUpRight className="w-4 h-4 opacity-70" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.whatsappDisplay, 'phone')}
                      aria-label="Copy WhatsApp number"
                      className="btn-banner-icon p-2 rounded-xl cursor-pointer"
                    >
                      {copiedKey === 'phone' ? <LuCheck className="w-4 h-4" /> : <LuCopy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Email */}
                <div className="py-5">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#FFB070] mb-1.5">
                    Email
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-poppins text-[15px] sm:text-base font-semibold text-[#F5EFE6] hover:text-[#FF7A30] transition-colors break-all inline-flex items-center gap-2"
                    >
                      <LuMail className="w-4 h-4 text-[#FF7A30] shrink-0" />
                      {CONTACT_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                      aria-label="Copy email address"
                      className="btn-banner-icon p-2 rounded-xl cursor-pointer shrink-0"
                    >
                      {copiedKey === 'email' ? <LuCheck className="w-4 h-4" /> : <LuCopy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Location */}
                <div className="py-5">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#FFB070] mb-1.5">
                    Location
                  </p>
                  <p className="font-poppins text-base font-semibold text-[#F5EFE6] flex items-center gap-2">
                    <LuMapPin className="w-4 h-4 text-[#FF7A30]" />
                    {CONTACT_INFO.location}
                  </p>
                </div>

                {/* Response Time */}
                <div className="py-5">
                  <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#FFB070] mb-1.5">
                    Response Time
                  </p>
                  <p className="font-poppins text-base font-semibold text-[#F5EFE6] flex items-center gap-2">
                    <LuClock className="w-4 h-4 text-[#34D399]" />
                    {CONTACT_INFO.responseTime}
                  </p>
                </div>

                {/* Social Links */}
                <div className="pt-6 flex items-center gap-2.5">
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
                        className="btn-banner-icon w-11 h-11 rounded-2xl flex items-center justify-center"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.aside>

            {/* Right Glass Form Panel */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="lg:col-span-7 glass-panel rounded-[30px] p-6 sm:p-10"
            >
              {formState.isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 px-4 py-3 rounded-2xl text-sm font-semibold"
                  style={{
                    background: 'var(--emerald-soft)',
                    color: 'var(--emerald)',
                    border: '1px solid var(--emerald)',
                  }}
                >
                  ✓ Ready! WhatsApp is opening with your message pre-filled.
                </motion.div>
              )}

              {formState.error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 px-4 py-3 rounded-2xl text-sm font-semibold bg-red-500/10 text-red-400 border border-red-500/40"
                >
                  {formState.error}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {contactPageData.formFields.slice(0, 2).map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] mb-2"
                        style={{ color: 'var(--text-muted)' }}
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
                        className="w-full px-4 py-3.5 rounded-2xl text-sm font-medium transition-all focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)] outline-none"
                        style={{
                          background: 'var(--bg-input)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-strong)',
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] mb-2"
                    style={{ color: 'var(--text-muted)' }}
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
                    className="w-full px-4 py-3.5 rounded-2xl text-sm font-medium transition-all focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)] outline-none"
                    style={{
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-strong)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-mono font-bold uppercase tracking-[0.14em] mb-2"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {contactPageData.formFields[3].label}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder={contactPageData.formFields[3].placeholder}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3.5 rounded-2xl text-sm font-medium resize-y transition-all focus:ring-2 focus:ring-[var(--accent)] focus:border-[var(--accent)] outline-none"
                    style={{
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-strong)',
                    }}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={formState.isSubmitting}
                    className={`btn-primary inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                      isFormValid ? '' : 'opacity-85'
                    }`}
                  >
                    {formState.isSubmitting ? 'Opening WhatsApp...' : contactPageData.buttonText}
                    <LuSend className="w-4 h-4" />
                  </button>

                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {contactPageData.helperText}
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
