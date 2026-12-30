'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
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
import { getProjectById, getNextProject, type Project } from '@/logic/Logic_project';
import { AtelierButton, CountUpNumber, DrawLine } from '@/components/ui';

function ProjectDetailContent({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  const coverRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ['start end', 'end start'],
  });
  const coverY = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const nextImage = useCallback(() => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % project.gallery.length);
  }, [project.gallery.length, lightboxIdx]);
  const prevImage = useCallback(() => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + project.gallery.length) % project.gallery.length);
  }, [project.gallery.length, lightboxIdx]);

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

  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip relative bg-background">
        {/* NEW Dark Header Strip */}
        <section className="cinema-stage-bg pt-28 sm:pt-32 pb-28 sm:pb-36 px-5 sm:px-8 lg:px-12 text-[#EDE8DF]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <AtelierButton href="/project" variant="on-dark-outline" size="sm">
                <LuArrowLeft className="w-3.5 h-3.5" />
                <span>All Projects</span>
              </AtelierButton>

              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                <span className="px-3 py-1 rounded-full bg-[#C2A47E]/20 text-[#E7D2B5] border border-[#C2A47E]/45">
                  {project.category}
                </span>
                <span
                  className={`px-3 py-1 rounded-full ${project.status === 'completed'
                    ? 'bg-[#A9BBA9]/[0.18] text-[#C7D8C7]'
                    : 'bg-[#C2A47E]/20 text-[#E7D2B5]'
                    }`}
                >
                  {project.status === 'completed' ? 'Completed' : 'In Progress'}
                </span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-3xl">
                <h1 className="font-jakarta font-bold tracking-[-0.045em] leading-[1.0] text-[clamp(2.35rem,5.4vw,4.5rem)]">
                  {project.title}
                </h1>
                <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.7] text-[#A39D93] max-w-[60ch]">
                  {project.detailSubtitle ?? project.shortDescription}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                {project.websiteLink && (
                  <AtelierButton href={project.websiteLink} external variant="accent" size="md">
                    <span>Visit Live Site</span>
                    <LuExternalLink className="w-4 h-4" />
                  </AtelierButton>
                )}
                {!project.websiteLink && project.prototypeLink && (
                  <AtelierButton href={project.prototypeLink} external variant="accent" size="md">
                    <span>View Prototype</span>
                    <LuExternalLink className="w-4 h-4" />
                  </AtelierButton>
                )}
                <AtelierButton href="/contact" variant="on-dark" size="md">
                  <span>Discuss Similar</span>
                </AtelierButton>
              </div>
            </div>
          </div>
        </section>

        {/* Overlapping Panoramic Monograph Showcase Plate */}
        <section className="relative z-20 -mt-20 sm:-mt-24 px-5 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div
              ref={coverRef}
              onClick={() => setLightboxIdx(0)}
              data-cursor="PREVIEW"
              className="relative p-2.5 sm:p-3.5 rounded-[28px] cursor-zoom-in group shadow-gallery-hover bg-surface border border-line"
            >
              <div className="relative aspect-[16/9] max-h-[560px] w-full overflow-hidden rounded-[20px]">
                <motion.div
                  style={{ y: coverY }}
                  className="absolute inset-x-0 -top-4 -bottom-4 will-change-transform"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    priority
                    loading="eager"
                    sizes="100vw"
                    className={
                      project.galleryFit === 'contain'
                        ? 'object-contain transition-transform duration-700 group-hover:scale-[1.02]'
                        : 'object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.02]'
                    }
                  />
                </motion.div>
              </div>
              <div className="pt-3 px-2 flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span>{project.coverCaption ?? 'FIG. 01 — Panoramic Plate'}</span>
                <span className="inline-flex items-center gap-1">
                  <LuMaximize2 className="w-3 h-3" /> Expand Fullscreen
                </span>
              </div>
            </div>

            {/* 4-Column Architectural Fact Strip */}
            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Category', value: project.infoTiles?.category ?? project.category },
                {
                  label: 'Status',
                  value:
                    project.infoTiles?.status ??
                    (project.status === 'completed' ? 'Shipped & Live' : 'In Progress'),
                },
                {
                  label: 'Lead Stack',
                  value:
                    project.infoTiles?.leadStack ??
                    project.tools.slice(0, 2).map((t) => t.name).join(' + '),
                },
                {
                  label: 'Key Highlight',
                  value:
                    project.infoTiles?.keyHighlight ??
                    (project.stats[0]?.value
                      ? `${project.stats[0].value} ${project.stats[0].label}`
                      : 'Production Ready'),
                },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="atelier-card !rounded-[20px] p-5"
                >
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] mb-1 text-muted">
                    {fact.label}
                  </span>
                  <span className="block font-jakarta font-semibold text-[15px] text-primary">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Overview & 3 Contrasting Metric Tiles */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 atelier-card !rounded-[28px] p-7 sm:p-10">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-cobalt">
                01 · Overview &amp; Challenge
              </span>
              <h2 className="font-jakarta font-bold text-2xl sm:text-3xl tracking-[-0.03em] mt-2 mb-5 text-primary">
                The story behind the build.
              </h2>
              <p className="text-[16px] sm:text-[17px] leading-[1.85] whitespace-pre-line text-secondary">
                {project.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {project.stats.map((st, idx) => (
                <div
                  key={st.label}
                  className={`rounded-[24px] p-6 sm:p-7 flex items-center justify-between gap-4 ${idx === 0
                    ? 'bg-accent text-accent-fg'
                    : idx === 1
                      ? 'atelier-card !rounded-[24px] text-primary'
                      : 'bg-ink text-[#EDE8DF] border border-[#2E2C29]'
                    }`}
                >
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                      Metric 0{idx + 1}
                    </span>
                    <span className="block text-sm font-medium mt-1 opacity-90">
                      {st.label}
                    </span>
                    {st.note && (
                      <span className="block text-xs mt-1 opacity-75">
                        {st.note}
                      </span>
                    )}
                  </div>
                  <div className="font-serif text-5xl sm:text-6xl leading-none">
                    <CountUpNumber value={st.value} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inline Tech Stack Ledger */}
          <div className="mt-16 pt-12 hairline-t">
            <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] mb-6 text-cobalt">
              02 · Technologies &amp; Craft Tools
            </span>
            <div className="flex flex-wrap gap-3">
              {project.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="atelier-card !rounded-full pl-2.5 pr-5 py-2 flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center p-1.5 shrink-0 bg-[#FAF8F4] border border-line">
                    <div className="relative w-full h-full">
                      <Image
                        src={tool.icon}
                        alt={tool.name}
                        fill
                        unoptimized
                        sizes="32px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-primary">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features Section (when provided) */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className="mt-16 pt-12 hairline-t">
              <div className="mb-8">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-cobalt">
                  03 · Key Features
                </span>
                <h2 className="font-jakarta font-bold text-2xl sm:text-3xl tracking-[-0.03em] mt-1 text-primary">
                  Core Experience Highlights
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={feature.title}
                    className="atelier-card !rounded-[22px] p-6 flex items-start gap-4"
                  >
                    <span className="font-serif italic text-3xl leading-none text-accent shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-jakarta font-semibold text-base sm:text-lg text-primary">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.68] text-secondary">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gallery Plates */}
          {project.gallery.length > 0 && (
            <div className="mt-16 pt-12 hairline-t">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-cobalt">
                    {project.keyFeatures && project.keyFeatures.length > 0
                      ? '04 · Visual Plates'
                      : '03 · Visual Plates'}
                  </span>
                  <h2 className="font-jakarta font-bold text-2xl sm:text-3xl tracking-[-0.03em] mt-1 text-primary">
                    Interface Gallery
                  </h2>
                </div>
                <span className="font-mono text-[11px] hidden sm:inline text-muted">
                  Click any plate for fullscreen
                </span>
              </div>

                <div
                  className={
                    project.galleryFit === 'contain'
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                      : 'grid grid-cols-1 sm:grid-cols-2 gap-6'
                  }
                >
                  {project.gallery.map((img, idx) => (
                      <figure
                        key={img.src}
                        className={
                          project.galleryFit !== 'contain' && idx === 0
                            ? 'sm:col-span-2'
                            : ''
                        }
                      >
                        <div
                          onClick={() => setLightboxIdx(idx)}
                          data-cursor="PREVIEW"
                          className="p-2.5 cursor-zoom-in group atelier-card !rounded-[22px]"
                        >
                          {project.galleryFit === 'contain' ? (
                            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[14px] bg-background border border-line flex items-center justify-center p-3">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={img.src}
                                alt={img.alt}
                                loading="eager"
                                className="max-w-full max-h-full w-auto h-auto rounded-lg shadow-sm object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                          ) : (
                            <div
                              className={`relative w-full overflow-hidden rounded-[14px] ${idx === 0 ? 'aspect-[16/9]' : 'aspect-[16/10]'
                                }`}
                            >
                              <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                loading="eager"
                                sizes={idx === 0 ? '100vw' : '50vw'}
                                className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.03]"
                              />
                            </div>
                          )}
                        </div>
                        <figcaption className="mt-2.5 font-mono text-[11px] flex items-center gap-2 text-muted">
                          <span className="text-cobalt">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{img.caption || img.alt}</span>
                        </figcaption>
                      </figure>
                ))}
                    </div>
            </div>
          )}

                <DrawLine className="my-16" color="var(--border-strong)" />

                {/* Dark Next-Project Teaser Card with Cover Preview */}
                <Link
                  href={`/project/${nextProject.id}`}
                  data-cursor="NEXT ↗"
                  className="group rounded-[28px] overflow-hidden cinema-stage-bg border border-[#2E2C29] shadow-gallery-hover grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-8 items-center text-[#EDE8DF]"
                >
                  <div className="md:col-span-7">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#A39D93]">
                      Next Case Study
                    </span>
                    <h3 className="font-jakarta font-bold text-2xl sm:text-4xl tracking-[-0.03em] mt-2 group-hover:text-[#C2A47E] transition-colors">
                      {nextProject.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#A39D93] line-clamp-2 max-w-lg">
                      {nextProject.shortDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#EDE8DF]">
                      Open Case Study
                      <LuArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                  <div className="md:col-span-5 relative aspect-[16/10] rounded-[18px] overflow-hidden border border-white/15">
                    <Image
                      src={nextProject.image}
                      alt={nextProject.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                </Link>
              </section>
            </main>

      {/* Fullscreen Lightbox */}
          <AnimatePresence>
            {lightboxIdx !== null && project.gallery[lightboxIdx] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                data-lenis-prevent
                className="fixed inset-0 z-[130] bg-[#111110]/[0.92] backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
              >
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="atelier-btn-icon-dark absolute top-5 right-5 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
                >
                  <LuX className="w-5 h-5" />
                </button>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-5xl max-h-[78vh] rounded-[20px] overflow-hidden border border-white/15 bg-[#1B1A18] flex items-center justify-center p-4 sm:p-6"
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                    src={project.gallery[lightboxIdx].src}
                    alt={project.gallery[lightboxIdx].alt}
                    className="max-w-full max-h-[72vh] w-auto h-auto rounded-lg object-contain"
                  />
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mt-6 flex items-center gap-5"
                >
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous screenshot"
                    className="atelier-btn-icon-dark w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <LuChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="text-center">
                    <p className="text-sm font-medium text-[#EDE8DF]">
                      {project.gallery[lightboxIdx].caption || project.gallery[lightboxIdx].alt}
                    </p>
                    <p className="font-mono text-[11px] text-[#A39D93] mt-0.5">
                      {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                      {String(project.gallery.length).padStart(2, '0')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next screenshot"
                    className="atelier-btn-icon-dark w-11 h-11 rounded-full flex items-center justify-center cursor-pointer"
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

        export default function ProjectDetailPage() {
  const params = useParams();
        const id = String(params?.id ?? '');
        const project = getProjectById(id);

        if (!project) {
    return (
        <>
          <Navbar />
          <main className="flex-1 flex items-center justify-center pt-32 pb-24 px-6 bg-background">
            <div className="text-center max-w-md atelier-card p-10">
              <h1 className="font-jakarta font-semibold text-2xl text-primary">
                Project Not Found
              </h1>
              <p className="mt-3 text-sm text-secondary">
                The case study you&apos;re looking for doesn&apos;t exist or may have moved.
              </p>
              <div className="mt-6">
                <AtelierButton href="/project" variant="cobalt">
                  <LuArrowLeft className="w-4 h-4" />
                  <span>Back to Projects</span>
                </AtelierButton>
              </div>
            </div>
          </main>
          <Footer />
        </>
        );
  }

        const nextProject = getNextProject(id);
        return <ProjectDetailContent project={project} nextProject={nextProject} />;
}
