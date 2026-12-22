'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { LuArrowLeft, LuArrowRight, LuArrowUpRight, LuX, LuExternalLink } from 'react-icons/lu';
import { projectData, slideVariants, type Project } from '@/logic/Logic_project';
import { SectionHeader, TiltSpotlightCard, CountUpNumber } from '@/components/ui';

function HomeProjectCard({
  project,
  indexLabel,
  onSelect,
}: {
  project: Project;
  indexLabel: string;
  onSelect: () => void;
}) {
  return (
    <TiltSpotlightCard
      onClick={onSelect}
      className="group cursor-pointer w-full rounded-[26px] p-4 glass-panel flex flex-col h-full"
    >
      {/* Image Frame — Fixed 16:10 aligned across both cards */}
      <div
        className="relative aspect-[16/10] w-full shrink-0 rounded-[18px] overflow-hidden mb-5"
        style={{ border: '1px solid var(--border-subtle)' }}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070A14]/45 via-transparent to-transparent opacity-60"
        />
        {/* Status Pill */}
        <span
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.12em] backdrop-blur-md"
          style={{
            background:
              project.status === 'completed'
                ? 'rgba(5, 150, 105, 0.90)'
                : 'rgba(255, 122, 48, 0.92)',
            color: project.status === 'completed' ? '#F5EFE6' : '#070A14',
          }}
        >
          {project.status === 'completed' ? 'DONE' : 'IN PROGRESS'}
        </span>
        {/* Index Chip */}
        <span
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold backdrop-blur-md"
          style={{
            background: 'rgba(7, 10, 20, 0.72)',
            color: '#F5EFE6',
            border: '1px solid rgba(255,255,255,0.14)',
          }}
        >
          {indexLabel}
        </span>
      </div>

      {/* Content — Uniform vertical geometry for equal card heights */}
      <div className="px-1.5 pb-1 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p
              className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--accent)' }}
            >
              {project.category}
            </p>
            <h3
              className="font-poppins font-bold text-lg sm:text-xl mt-1 leading-snug line-clamp-2 min-h-[3.5rem] transition-colors duration-200 group-hover:text-[var(--accent)]"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h3>
          </div>
          <span className="card-arrow-badge w-10 h-10 rounded-full shrink-0 flex items-center justify-center">
            <LuArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        <p
          className="mt-3 text-sm leading-relaxed line-clamp-3 min-h-[4.5rem]"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.shortDescription}
        </p>

        {/* Tech Pills — Locked to bottom baseline */}
        <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool.name}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
              style={{
                background: 'var(--bg-primary)',
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {tool.name}
            </span>
          ))}
        </div>
      </div>
    </TiltSpotlightCard>
  );
}

export default function ProjectSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const touchStartX = useRef(0);

  const slidesCount = Math.ceil(projectData.projects.length / 2);
  const visibleProjects = projectData.projects.slice(currentSlide * 2, currentSlide * 2 + 2);

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slidesCount);
  }, [slidesCount]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slidesCount) % slidesCount);
  }, [slidesCount]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <>
      <section
        id="project"
        className="relative py-24 sm:py-32 overflow-hidden"
        style={{
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        {/* Subtle Grid Pattern Accent */}
        <div
          aria-hidden="true"
          className="pattern-grid absolute inset-0 pointer-events-none opacity-60"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          {/* Split Header (Desain C Inspired) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeader
              index={projectData.index}
              eyebrow={projectData.eyebrow}
              title={projectData.title}
              highlight={projectData.titleAccent}
              subtitle={projectData.subtitle}
            />

            <Link
              href="/project"
              className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap"
            >
              <span>{projectData.loadMore}</span>
              <LuArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Smooth Spring Carousel */}
          <div
            className="overflow-visible"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 50) {
                if (diff > 0) handleNext();
                else handlePrev();
              }
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch"
              >
                {visibleProjects.map((project, idx) => {
                  const globalIdx = currentSlide * 2 + idx + 1;
                  return (
                    <div key={project.id} className="h-full flex">
                      <HomeProjectCard
                        project={project}
                        indexLabel={String(globalIdx).padStart(2, '0')}
                        onSelect={() => setSelectedProject(project)}
                      />
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Controls */}
          <div className="mt-12 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous projects slide"
              className="btn-icon w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
            >
              <LuArrowLeft className="w-5 h-5" />
            </button>

            <div
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-full"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {Array.from({ length: slidesCount }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setDirection(i > currentSlide ? 1 : -1);
                    setCurrentSlide(i);
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                  className="h-2.5 rounded-full transition-all duration-300 cursor-pointer border-0 hover:-translate-y-0.5"
                  style={{
                    width: i === currentSlide ? 32 : 10,
                    background: i === currentSlide ? 'var(--accent)' : 'var(--border-strong)',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next projects slide"
              className="btn-icon w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
            >
              <LuArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Sleek Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProject(null);
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-studio"
              style={{
                background: 'var(--bg-card-solid)',
                border: '1px solid var(--border-strong)',
              }}
            >
              {/* Hero Cover */}
              <div className="relative h-60 sm:h-80 w-full">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover object-left-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card-solid)] via-transparent to-black/30"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="btn-banner-icon absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md cursor-pointer"
                >
                  <LuX className="w-5 h-5" />
                </button>
                <span
                  className="absolute bottom-4 left-6 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider"
                  style={{
                    background: 'var(--accent)',
                    color: '#070A14',
                  }}
                >
                  {selectedProject.category}
                </span>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
                  <h3
                    className="font-poppins font-bold text-2xl sm:text-3xl tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {selectedProject.title}
                  </h3>
                  <p
                    className="mt-4 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {selectedProject.fullDescription}
                  </p>

                  {/* Metrics */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    {selectedProject.stats.map((st) => (
                      <div
                        key={st.label}
                        className="rounded-2xl p-3.5"
                        style={{
                          background: 'var(--bg-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div
                          className="font-poppins font-bold text-xl sm:text-2xl"
                          style={{ color: 'var(--accent)' }}
                        >
                          <CountUpNumber value={st.value} />
                        </div>
                        <div
                          className="text-[10px] font-mono uppercase tracking-wider mt-1"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={`/project/${selectedProject.id}`}
                      onClick={() => setSelectedProject(null)}
                      className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                    >
                      {projectData.viewMoreDetail}
                      <LuArrowRight className="w-4 h-4" />
                    </Link>

                    {selectedProject.websiteLink && (
                      <a
                        href={selectedProject.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold"
                      >
                        Visit Live Site
                        <LuExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Tools Sidebar */}
                <div className="lg:col-span-4">
                  <div
                    className="rounded-2xl p-5"
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <p
                      className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] mb-4"
                      style={{ color: 'var(--accent)' }}
                    >
                      Tech Stack
                    </p>
                    <div className="space-y-2.5">
                      {selectedProject.tools.map((tool) => (
                        <div
                          key={tool.name}
                          className="flex items-center gap-3 p-2.5 rounded-xl"
                          style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-subtle)',
                          }}
                        >
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 p-1.5"
                            style={{ background: tool.lightWell ? '#F5EFE6' : 'var(--bg-primary)' }}
                          >
                            <div className="relative w-full h-full">
                              <Image src={tool.icon} alt={tool.name} fill className="object-contain" />
                            </div>
                          </div>
                          <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {tool.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
