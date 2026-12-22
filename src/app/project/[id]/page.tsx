'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LuArrowLeft,
  LuArrowRight,
  LuExternalLink,
  LuMaximize2,
  LuX,
  LuChevronLeft,
  LuChevronRight,
} from 'react-icons/lu';
import { Navbar, Footer } from '@/components/layout';
import { getProjectById, getNextProject } from '@/logic/Logic_project';
import { CountUpNumber } from '@/components/ui';

export default function ProjectDetailPage() {
  const params = useParams();
  const id = String(params?.id ?? '');
  const project = getProjectById(id);
  const nextProject = getNextProject(id);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const nextImage = useCallback(() => {
    if (!project || lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % project.gallery.length);
  }, [project, lightboxIdx]);

  const prevImage = useCallback(() => {
    if (!project || lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + project.gallery.length) % project.gallery.length);
  }, [project, lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, closeLightbox, nextImage, prevImage]);

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-32 pb-24 px-6" style={{ background: 'var(--bg-primary)' }}>
          <div className="text-center max-w-md glass-panel rounded-[28px] p-10">
            <h1 className="font-poppins font-bold text-2xl" style={{ color: 'var(--text-primary)' }}>
              Project Not Found
            </h1>
            <p className="mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
              The case study you&apos;re looking for doesn&apos;t exist or may have moved.
            </p>
            <Link
              href="/project"
              className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
              style={{ background: 'var(--accent)', color: '#070A14' }}
            >
              <LuArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // Dynamic sequential numbering — never duplicate
  let sectionCounter = 1;
  const nextNumber = () => String(sectionCounter++).padStart(2, '0');
  const numOverview = nextNumber();
  const numTools = nextNumber();
  const numGallery = project.gallery.length > 0 ? nextNumber() : '';

  return (
    <>
      <Navbar />
      <main className="flex-1 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        <div
          aria-hidden="true"
          className="pattern-grid absolute inset-x-0 top-0 h-[560px] pointer-events-none"
        />

        <article className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-24 sm:pt-32">
          {/* Back Link */}
          <Link
            href="/project"
            className="btn-secondary inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-8"
          >
            <LuArrowLeft className="w-3.5 h-3.5" />
            All Projects
          </Link>

          {/* Editorial Split Showcase Banner (Desain D + C) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[32px] p-6 sm:p-10 glass-panel relative overflow-hidden"
          >
            <div className="lg:col-span-6 relative z-10">
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider"
                  style={{
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    border: '1px solid var(--accent-border)',
                  }}
                >
                  {project.category}
                </span>
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider"
                  style={{
                    background:
                      project.status === 'completed'
                        ? 'var(--emerald-soft)'
                        : 'var(--cobalt-soft)',
                    color:
                      project.status === 'completed'
                        ? 'var(--emerald)'
                        : 'var(--text-primary)',
                  }}
                >
                  {project.status === 'completed' ? 'COMPLETED' : 'IN PROGRESS'}
                </span>
              </div>

              <h1
                className="font-poppins font-bold tracking-[-0.035em] leading-[1.08]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.8vw, 3.1rem)',
                  color: 'var(--text-primary)',
                }}
              >
                {project.title}
              </h1>

              <p
                className="mt-4 text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.shortDescription}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.websiteLink && (
                  <a
                    href={project.websiteLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                  >
                    Visit Live Website
                    <LuExternalLink className="w-4 h-4" />
                  </a>
                )}
                <Link
                  href="/contact"
                  className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                >
                  Discuss Similar Project
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div
                onClick={() => setLightboxIdx(0)}
                className="relative aspect-[16/10] rounded-[22px] overflow-hidden cursor-zoom-in group shadow-studio"
                style={{ border: '1px solid var(--border-strong)' }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  className="object-cover object-left-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full text-[11px] font-mono font-semibold bg-black/65 text-white backdrop-blur-md inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                  <LuMaximize2 className="w-3.5 h-3.5" />
                  Preview
                </span>
              </div>
            </div>
          </motion.div>

          {/* Sticky Editorial Section 01: Overview & Impact */}
          <section className="mt-20 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-start">
            <div className="lg:sticky lg:top-28">
              <span
                className="font-poppins font-light text-5xl sm:text-6xl leading-none block"
                style={{ color: 'var(--accent)' }}
              >
                {numOverview}.
              </span>
              <h2
                className="font-poppins font-bold text-xl mt-2"
                style={{ color: 'var(--text-primary)' }}
              >
                Overview &amp; Impact
              </h2>
            </div>

            <div>
              <p
                className="text-base sm:text-[17px] leading-[1.82] whitespace-pre-line max-w-3xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.fullDescription}
              </p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.stats.map((st) => (
                  <div
                    key={st.label}
                    className="card-popup rounded-2xl p-6 glass-panel"
                  >
                    <div
                      className="font-poppins font-bold text-3xl sm:text-4xl leading-none"
                      style={{ color: 'var(--accent)' }}
                    >
                      <CountUpNumber value={st.value} />
                    </div>
                    <p
                      className="mt-2 text-[11px] font-mono font-semibold uppercase tracking-[0.12em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Sticky Editorial Section 02: Tech Stack */}
          <section
            className="mt-20 pt-16 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-start"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div className="lg:sticky lg:top-28">
              <span
                className="font-poppins font-light text-5xl sm:text-6xl leading-none block"
                style={{ color: 'var(--accent)' }}
              >
                {numTools}.
              </span>
              <h2
                className="font-poppins font-bold text-xl mt-2"
                style={{ color: 'var(--text-primary)' }}
              >
                Tools &amp; Stack
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {project.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="card-popup rounded-2xl p-4 flex items-center gap-3 glass-panel"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center p-1.5 shrink-0"
                    style={{ background: tool.lightWell ? '#F5EFE6' : 'var(--bg-primary)' }}
                  >
                    <div className="relative w-full h-full">
                      <Image src={tool.icon} alt={tool.name} fill className="object-contain" />
                    </div>
                  </div>
                  <span className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Sticky Editorial Section 03: Gallery with Lightbox */}
          {project.gallery.length > 0 && (
            <section
              className="mt-20 pt-16 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12 items-start"
              style={{ borderTop: '1px solid var(--border-subtle)' }}
            >
              <div className="lg:sticky lg:top-28">
                <span
                  className="font-poppins font-light text-5xl sm:text-6xl leading-none block"
                  style={{ color: 'var(--accent)' }}
                >
                  {numGallery}.
                </span>
                <h2
                  className="font-poppins font-bold text-xl mt-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Project Gallery
                </h2>
                <p className="mt-2 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  Click any screenshot to inspect fullscreen.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.gallery.map((img, idx) => (
                  <motion.figure
                    key={img.src}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.2) }}
                    className={idx === 0 ? 'sm:col-span-2' : ''}
                  >
                    <div
                      onClick={() => setLightboxIdx(idx)}
                      className={`relative rounded-[20px] overflow-hidden cursor-zoom-in group shadow-studio ${
                        idx === 0 ? 'aspect-[16/9]' : 'aspect-[16/10]'
                      }`}
                      style={{
                        border: '1px solid var(--border-subtle)',
                        background: 'var(--bg-card-solid)',
                      }}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={idx === 0 ? '100vw' : '50vw'}
                        className="object-cover object-left-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                        <span className="w-11 h-11 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all">
                          <LuMaximize2 className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                    <figcaption
                      className="mt-2.5 text-xs font-mono flex items-center gap-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span style={{ color: 'var(--accent)' }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{img.caption || img.alt}</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            </section>
          )}

          {/* Next Project Navigation Strip */}
          <div
            className="mt-24 pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
                Next Case Study
              </p>
              <Link
                href={`/project/${nextProject.id}`}
                className="font-poppins font-bold text-xl sm:text-2xl mt-1 inline-flex items-center gap-2 group hover:text-[var(--accent)] transition-colors"
                style={{ color: 'var(--text-primary)' }}
              >
                {nextProject.title}
                <LuArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <Link
              href="/contact"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
            >
              Start a Project
              <LuArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && project.gallery[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="btn-banner-icon absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
            >
              <LuX className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-black"
            >
              <Image
                src={project.gallery[lightboxIdx].src}
                alt={project.gallery[lightboxIdx].alt}
                fill
                className="object-contain"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-5 flex items-center gap-5"
            >
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous screenshot"
                className="btn-banner-icon w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
              >
                <LuChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-center">
                <p className="text-sm font-semibold text-white">
                  {project.gallery[lightboxIdx].caption || project.gallery[lightboxIdx].alt}
                </p>
                <p className="text-xs font-mono text-white/60 mt-0.5">
                  {lightboxIdx + 1} / {project.gallery.length}
                </p>
              </div>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next screenshot"
                className="btn-banner-icon w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
              >
                <LuChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
