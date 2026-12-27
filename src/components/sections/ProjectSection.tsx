'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  LuArrowRight,
  LuArrowUpRight,
  LuX,
  LuExternalLink,
  LuLayoutGrid,
  LuList,
} from 'react-icons/lu';
import { projectData, type Project } from '@/logic/Logic_project';
import {
  AtelierButton,
  CountUpNumber,
  DrawLine,
  EditorialSectionHead,
  ParallaxImageWindow,
} from '@/components/ui';

function GalleryProjectCard({
  project,
  indexLabel,
  onSelect,
}: {
  project: Project;
  indexLabel: string;
  onSelect: () => void;
}) {
  return (
    <article
      onClick={onSelect}
      data-cursor="VIEW ↗"
      className="group cursor-pointer atelier-card w-full h-full flex flex-col p-4 sm:p-5"
    >
      {/* Locked 16:10 Parallax Frame — identical top & height across all cards */}
      <div className="mb-6">
        <ParallaxImageWindow
          src={project.image}
          alt={project.title}
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          aspectClass="aspect-[16/10]"
          roundedClass="rounded-[16px]"
        />
      </div>

      {/* Uniform Content Geometry — Guarantees 0px row variance */}
      <div className="flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 pb-3 mb-4 font-mono text-[10.5px] uppercase tracking-[0.14em] border-b border-line text-muted">
          <span>
            {indexLabel} · {project.category}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-full ${
              project.status === 'completed'
                ? 'bg-emerald-soft text-emerald'
                : 'bg-accent-soft text-accent'
            }`}
          >
            {project.status === 'completed' ? 'Completed' : 'In Progress'}
          </span>
        </div>

        <div className="flex items-start justify-between gap-4">
          <h3 className="font-jakarta font-semibold text-xl sm:text-[22px] tracking-[-0.025em] leading-[1.25] line-clamp-2 min-h-[3.5rem] transition-colors duration-200 text-primary group-hover:text-[var(--cobalt)]">
            {project.title}
          </h3>
          <span className="card-arrow-badge w-10 h-10 rounded-full shrink-0 flex items-center justify-center">
            <LuArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        <p className="mt-2.5 text-[14.5px] leading-[1.68] line-clamp-3 min-h-[4.65rem] text-secondary">
          {project.shortDescription}
        </p>

        <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-line">
          <span className="font-mono text-[11px] truncate text-muted">
            {project.tools.map((t) => t.name).join(' · ')}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] shrink-0 transition-colors text-primary group-hover:text-[var(--cobalt)]">
            Case Study →
          </span>
        </div>
      </div>
    </article>
  );
}

function EditorialIndexList({
  projects,
  onSelect,
}: {
  projects: Project[];
  onSelect: (project: Project) => void;
}) {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(e.clientX - rect.left);
    pointerY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredProject(null)}
      className="relative hairline-t"
    >
      {projects.map((project, idx) => (
        <button
          key={project.id}
          type="button"
          onClick={() => onSelect(project)}
          onMouseEnter={() => setHoveredProject(project)}
          data-cursor="OPEN ↗"
          className="group w-full text-left grid grid-cols-[44px_1fr_auto] lg:grid-cols-[56px_1.5fr_1fr_1fr_auto] gap-4 items-center py-6 sm:py-7 hairline-b transition-all duration-300 hover:pl-4 cursor-pointer bg-transparent border-x-0 border-t-0"
        >
          <span className="font-serif italic text-2xl sm:text-3xl transition-colors duration-200 text-muted group-hover:text-[var(--cobalt)]">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span className="font-jakarta font-semibold text-lg sm:text-2xl tracking-[-0.025em] transition-colors duration-200 text-primary group-hover:text-[var(--cobalt)]">
            {project.title}
          </span>
          <span className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            {project.category}
          </span>
          <span className="hidden lg:block font-mono text-[11px] truncate text-secondary">
            {project.tools.slice(0, 3).map((t) => t.name).join(' · ')}
          </span>
          <span className="card-arrow-badge w-10 h-10 rounded-full flex items-center justify-center shrink-0">
            <LuArrowUpRight className="w-4 h-4" />
          </span>
        </button>
      ))}

      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            key={hoveredProject.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              x: smoothX,
              y: smoothY,
              translateX: '-50%',
              translateY: '-115%',
            }}
            className="hidden lg:block pointer-events-none absolute top-0 left-0 w-[300px] p-2.5 rounded-[20px] shadow-gallery-hover z-30 bg-surface border border-cobalt-line"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px]">
              <Image
                src={hoveredProject.image}
                alt={hoveredProject.title}
                fill
                loading="eager"
                sizes="260px"
                className="object-cover object-left-top"
              />
            </div>
            <div className="pt-2 px-1 flex justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
              <span>{hoveredProject.category}</span>
              <span className="text-cobalt">Preview →</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectSection() {
  const [viewMode, setViewMode] = useState<'showcase' | 'index'>('showcase');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const spotlightProject = projectData.projects[spotlightIndex] ?? projectData.projects[0];
  const gridRow1 = projectData.projects.slice(0, 2);
  const gridRow2 = projectData.projects.slice(2, 4);

  const closeModal = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selectedProject) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedProject, closeModal]);

  return (
    <>
      <section
        id="project"
        className="section-sheet-light relative z-30 -mt-8 sm:-mt-12 pt-20 sm:pt-28 pb-20 sm:pb-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Header with Showcase / Index Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <EditorialSectionHead
              index="03"
              eyebrow="Selected Works"
              title="Experience &"
              italicWord="Projects."
              subtitle="Interactive spotlight monograph plus equal-height architectural project plates."
            />

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center p-1 rounded-full bg-stone border border-line"
                role="group"
                aria-label="Toggle project view layout"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('showcase')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                    viewMode === 'showcase'
                      ? 'bg-accent text-accent-fg'
                      : 'bg-transparent text-secondary'
                  }`}
                >
                  <LuLayoutGrid className="w-3.5 h-3.5" />
                  Showcase
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('index')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                    viewMode === 'index'
                      ? 'bg-accent text-accent-fg'
                      : 'bg-transparent text-secondary'
                  }`}
                >
                  <LuList className="w-3.5 h-3.5" />
                  Index
                </button>
              </div>

              <AtelierButton href="/project" variant="outline" size="md">
                <span>Explore All</span>
                <LuArrowUpRight className="w-4 h-4" />
              </AtelierButton>
            </div>
          </div>

          <DrawLine className="mb-10" />

          <AnimatePresence mode="wait">
            {viewMode === 'showcase' ? (
              <motion.div
                key="showcase-mode"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                {/* PART A: INTERACTIVE FEATURED SPOTLIGHT MONOGRAPH */}
                <div className="rounded-[28px] overflow-hidden cinema-stage-bg border border-[#2E2C29] shadow-gallery-hover text-[#EDE8DF]">
                  {/* Numbered Selector Strip */}
                  <div
                    className="flex items-center gap-2 overflow-x-auto px-5 sm:px-7 py-4 border-b border-[#2E2C29]"
                    role="group"
                    aria-label="Spotlight project selector"
                  >
                    {projectData.projects.map((p, idx) => {
                      const active = idx === spotlightIndex;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setSpotlightIndex(idx)}
                          className={`relative px-4 py-1.5 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer transition-colors border ${
                            active
                              ? 'bg-[#C2A47E] text-[#111110] border-[#C2A47E]'
                              : 'bg-[#1B1A18] text-[#A39D93] border-[#2E2C29] hover:text-[#EDE8DF]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')} · {p.title.replace(/^Website\s+/i, '').split('—')[0].trim()}
                        </button>
                      );
                    })}
                  </div>

                  {/* Asymmetric Spotlight Body */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={spotlightProject.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 p-5 sm:p-8 items-center"
                    >
                      <div
                        className="lg:col-span-7 cursor-pointer group"
                        onClick={() => setSelectedProject(spotlightProject)}
                        data-cursor="PREVIEW"
                      >
                        <ParallaxImageWindow
                          src={spotlightProject.image}
                          alt={spotlightProject.title}
                          priority
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          aspectClass="aspect-[16/10]"
                          roundedClass="rounded-[20px]"
                        />
                      </div>

                      <div className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] mb-4">
                            <span className="text-[#C2A47E]">
                              Featured · {String(spotlightIndex + 1).padStart(2, '0')}
                            </span>
                            <span className="opacity-35">·</span>
                            <span className="text-[#A39D93]">
                              {spotlightProject.category}
                            </span>
                          </div>

                          <h3 className="font-jakarta font-bold text-2xl sm:text-3xl tracking-[-0.03em] leading-[1.12] text-[#EDE8DF]">
                            {spotlightProject.title}
                          </h3>

                          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#A39D93]">
                            {spotlightProject.shortDescription}
                          </p>

                          {/* 3-Stat Row */}
                          <div className="mt-6 pt-5 grid grid-cols-3 gap-4 border-t border-[#2E2C29]">
                            {spotlightProject.stats.map((st) => (
                              <div key={st.label}>
                                <div className="font-serif text-3xl leading-none text-[#EDE8DF]">
                                  <CountUpNumber value={st.value} />
                                </div>
                                <div className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#A39D93] mt-1.5">
                                  {st.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-7 flex flex-wrap gap-3">
                          <AtelierButton
                            href={`/project/${spotlightProject.id}`}
                            variant="accent"
                            size="md"
                          >
                            <span>Read Case Study</span>
                            <LuArrowRight className="w-4 h-4" />
                          </AtelierButton>
                          <AtelierButton
                            onClick={() => setSelectedProject(spotlightProject)}
                            variant="on-dark-outline"
                            size="md"
                          >
                            <span>Quick Preview</span>
                          </AtelierButton>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* PART B: EQUAL-HEIGHT 2-UP ARCHITECTURAL PLATES (Rows 1 & 2) */}
                <div className="space-y-7">
                  <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch"
                    data-project-row="1"
                  >
                    {gridRow1.map((project, idx) => (
                      <div key={project.id} className="h-full flex">
                        <GalleryProjectCard
                          project={project}
                          indexLabel={String(idx + 1).padStart(2, '0')}
                          onSelect={() => setSelectedProject(project)}
                        />
                      </div>
                    ))}
                  </div>

                  <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch"
                    data-project-row="2"
                  >
                    {gridRow2.map((project, idx) => (
                      <div key={project.id} className="h-full flex">
                        <GalleryProjectCard
                          project={project}
                          indexLabel={String(idx + 3).padStart(2, '0')}
                          onSelect={() => setSelectedProject(project)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="index-mode"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <EditorialIndexList
                  projects={projectData.projects}
                  onSelect={(p) => setSelectedProject(p)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Quick-Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeModal();
            }}
            data-lenis-prevent
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[28px] shadow-gallery-hover bg-surface border border-line-strong"
            >
              <div className="relative h-60 sm:h-80 w-full bg-stone">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover object-left-top"
                />
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close modal"
                  className="atelier-btn-icon-dark absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer bg-[#111110]/[0.82]"
                >
                  <LuX className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cobalt">
                    {selectedProject.category} ·{' '}
                    {selectedProject.status === 'completed'
                      ? 'Completed'
                      : 'In Progress'}
                  </p>
                  <h3 className="font-jakarta font-semibold text-2xl sm:text-3xl tracking-[-0.03em] mt-2 text-primary">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.76] whitespace-pre-line text-secondary">
                    {selectedProject.fullDescription}
                  </p>

                  <div className="mt-8 grid grid-cols-3 gap-4 pt-6 hairline-t">
                    {selectedProject.stats.map((st) => (
                      <div key={st.label}>
                        <div className="font-serif text-3xl sm:text-4xl leading-none text-cobalt">
                          <CountUpNumber value={st.value} />
                        </div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.12em] mt-2 text-muted">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <AtelierButton
                      href={`/project/${selectedProject.id}`}
                      onClick={closeModal}
                      variant="cobalt"
                      size="md"
                    >
                      <span>Read Full Case Study</span>
                      <LuArrowRight className="w-4 h-4" />
                    </AtelierButton>

                    {selectedProject.websiteLink && (
                      <AtelierButton
                        href={selectedProject.websiteLink}
                        external
                        variant="outline"
                        size="md"
                      >
                        <span>Visit Live Site</span>
                        <LuExternalLink className="w-4 h-4" />
                      </AtelierButton>
                    )}
                    {!selectedProject.websiteLink && selectedProject.prototypeLink && (
                      <AtelierButton
                        href={selectedProject.prototypeLink}
                        external
                        variant="outline"
                        size="md"
                      >
                        <span>View Prototype</span>
                        <LuExternalLink className="w-4 h-4" />
                      </AtelierButton>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] mb-4 text-muted">
                    Tools Used
                  </p>
                  <div className="divide-y divide-line hairline-t hairline-b">
                    {selectedProject.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className="flex items-center gap-3 py-3"
                      >
                        <div className="w-8 h-8 rounded-[10px] flex items-center justify-center p-1.5 shrink-0 bg-[#FAF8F4] border border-line">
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
                        <span className="text-sm font-medium text-primary">
                          {tool.name}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="sr-only">
                    <Link href={`/project/${selectedProject.id}`}>
                      View {selectedProject.title}
                    </Link>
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
