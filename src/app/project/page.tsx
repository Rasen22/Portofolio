'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  LuArrowUpRight,
  LuExternalLink,
  LuLayoutGrid,
  LuList,
} from 'react-icons/lu';
import { Navbar, Footer } from '@/components/layout';
import {
  projectData,
  filterProjects,
  type Project,
  type ProjectFilter,
} from '@/logic/Logic_project';
import {
  ParallaxImageWindow,
  RevealText,
  ScrollInOut,
} from '@/components/ui';

function ProjectArchiveCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <ScrollInOut
      distance={30 + (index % 2) * 12}
      exitDistance={20 + (index % 2) * 6}
      className="h-full"
      innerClassName="h-full flex"
    >
      <Link
        href={`/project/${project.id}`}
        data-cursor="VIEW ↗"
        className="group atelier-card w-full h-full flex flex-col p-4 sm:p-5"
      >
        <div className="mb-6">
          <ParallaxImageWindow
            src={project.image}
            alt={project.title}
            priority={index < 2}
            sizes="(max-width: 768px) 100vw, 50vw"
            aspectClass="aspect-[16/10]"
            roundedClass="rounded-[16px]"
          />
        </div>

        <div className="flex flex-col flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 font-mono text-[10.5px] uppercase tracking-[0.12em] border-b border-line">
            <span className="truncate font-semibold text-secondary">
              {String(index + 1).padStart(2, '0')} · {project.category}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`px-2.5 py-0.5 rounded-full font-semibold ${
                  project.workType === 'internship'
                    ? 'badge-cobalt'
                    : 'badge-accent'
                }`}
              >
                {project.workType === 'internship' ? 'Internship' : 'Freelance'}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold ${
                  project.status === 'completed'
                    ? 'badge-emerald'
                    : 'badge-neutral'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    project.status === 'completed' ? 'bg-emerald' : 'bg-accent'
                  }`}
                />
                {project.status === 'completed' ? 'Completed' : 'In Progress'}
              </span>
            </div>
          </div>

          <div className="flex items-start justify-between gap-4">
            <h2 className="font-jakarta font-semibold text-xl sm:text-[22px] tracking-[-0.025em] leading-[1.25] line-clamp-2 min-h-[3.5rem] transition-colors text-primary group-hover:text-[var(--cobalt)]">
              {project.title}
            </h2>
            <span className="card-arrow-badge w-10 h-10 rounded-full shrink-0 flex items-center justify-center">
              <LuArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <p className="mt-2.5 text-[14.5px] leading-[1.68] line-clamp-3 min-h-[4.65rem] text-secondary">
            {project.shortDescription}
          </p>

          <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-line">
            <div className="flex flex-wrap gap-1.5 min-w-0">
              {project.tools.slice(0, 5).map((tool) => (
                <span
                  key={tool.name}
                  className="tag-chip px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold"
                >
                  {tool.name}
                </span>
              ))}
              {project.tools.length > 5 && (
                <span className="tag-chip px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold">
                  +{project.tools.length - 5}
                </span>
              )}
            </div>
            {project.prototypeLink ? (
              <span className="badge-accent inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] shrink-0">
                Prototype
                <LuExternalLink className="w-3 h-3" />
              </span>
            ) : (project.websiteLink || project.isLive) ? (
              <span className="badge-cobalt inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] shrink-0">
                Live
                <LuExternalLink className="w-3 h-3" />
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </ScrollInOut>
  );
}

function ProjectArchiveRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <ScrollInOut distance={28} exitDistance={18}>
      <Link
        href={`/project/${project.id}`}
        data-cursor="OPEN ↗"
        className="group atelier-card !rounded-[24px] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
      >
        <div className="md:col-span-4 relative aspect-[16/10] rounded-[16px] overflow-hidden border border-[var(--border-subtle)]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            loading="eager"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="md:col-span-7 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em]">
            <span className="font-semibold text-secondary">
              {String(index + 1).padStart(2, '0')} · {project.category}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-semibold ${
                project.workType === 'internship'
                  ? 'badge-cobalt'
                  : 'badge-accent'
              }`}
            >
              {project.workType === 'internship' ? 'Internship' : 'Freelance'}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold ${
                project.status === 'completed'
                  ? 'badge-emerald'
                  : 'badge-neutral'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  project.status === 'completed' ? 'bg-emerald' : 'bg-accent'
                }`}
              />
              {project.status === 'completed' ? 'Completed' : 'In Progress'}
            </span>
          </div>
          <h2 className="font-jakarta font-bold text-2xl tracking-[-0.025em] text-primary group-hover:text-[var(--cobalt)] transition-colors">
            {project.title}
          </h2>
          <p className="text-[14.5px] leading-[1.68] line-clamp-2 text-secondary">
            {project.shortDescription}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tools.map((tool) => (
              <span
                key={tool.name}
                className="tag-chip px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold"
              >
                {tool.name}
              </span>
            ))}
          </div>
        </div>
        <div className="md:col-span-1 flex md:justify-end">
          <span className="card-arrow-badge w-11 h-11 rounded-full flex items-center justify-center shrink-0">
            <LuArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    </ScrollInOut>
  );
}

export default function ProjectPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const bannerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: bannerProgress } = useScroll({
    target: bannerRef,
    offset: ['start start', 'end start'],
  });
  const smoothBanner = useSpring(bannerProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  // Smooth depth-recede as the rising curved light sheet glides over the archive banner
  const bannerScale = useTransform(smoothBanner, [0, 1], [1, 0.95]);
  const bannerOpacity = useTransform(smoothBanner, [0, 0.85, 1], [1, 0.55, 0.35]);
  const bannerY = useTransform(smoothBanner, [0, 1], [0, -22]);
  const bannerRadius = useTransform(smoothBanner, [0, 1], [0, 32]);

  const filteredProjects = filterProjects(projectData.projects, activeFilter);

  const filterOptions: { label: string; value: ProjectFilter; count: number }[] = [
    { label: 'All Works', value: 'all', count: projectData.projects.length },
    {
      label: 'Internship',
      value: 'internship',
      count: projectData.projects.filter((p) => p.workType === 'internship').length,
    },
    {
      label: 'Freelance',
      value: 'freelance',
      count: projectData.projects.filter((p) => p.workType === 'freelance').length,
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip relative bg-ink">
        {/* DARK ARCHIVE COMMAND BANNER — Smooth Depth-Recede Section Transition */}
        <section ref={bannerRef} className="relative z-10 bg-ink">
          <motion.div
            style={
              prefersReduced
                ? undefined
                : {
                    scale: bannerScale,
                    opacity: bannerOpacity,
                    y: bannerY,
                    borderRadius: bannerRadius,
                  }
            }
            className="cinema-stage-bg pt-28 sm:pt-32 pb-16 sm:pb-20 px-5 sm:px-8 lg:px-12 text-[#EDE8DF] origin-top overflow-hidden will-change-transform"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#2E2C29]">
                <div className="max-w-2xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A39D93] mb-3">
                    Portfolio Archive
                  </p>
                  <h1 className="font-jakarta font-bold tracking-[-0.045em] leading-[0.98] text-[clamp(2.6rem,6vw,5rem)]">
                    <RevealText>
                      Selected{' '}
                      <span className="font-serif italic font-normal text-[#C2A47E] text-[1.08em]">
                        Projects.
                      </span>
                    </RevealText>
                  </h1>
                  <p className="mt-4 text-[15.5px] sm:text-[17px] leading-[1.7] text-[#A39D93]">
                    {projectData.subtitle}
                  </p>
                </div>

                <div className="shrink-0">
                  <div className="overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={filteredProjects.length}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="font-serif italic text-5xl sm:text-6xl leading-none text-[#EDE8DF]"
                      >
                        {String(filteredProjects.length).padStart(2, '0')}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <span className="block font-mono not-italic text-[10px] uppercase tracking-[0.16em] text-[#A39D93] mt-1">
                    Matching Works
                  </span>
                </div>
              </div>

              {/* Inline Command Bar: All Works / Internship / Freelance + Grid/List Toggle */}
              <div className="pt-7 flex flex-wrap items-center justify-between gap-4">
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter projects by work type"
                >
                  {filterOptions.map((opt) => {
                    const active = activeFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setActiveFilter(opt.value)}
                        className={`relative px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors border ${
                          active
                            ? 'text-[#111110] border-transparent'
                            : 'text-[#EDE8DF] border-[#2E2C29] hover:border-[#C2A47E]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="archive-filter-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                            className="absolute inset-0 rounded-full z-0 bg-[#C2A47E]"
                          />
                        )}
                        <span className="relative z-10">
                          {opt.label} · 0{opt.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Grid / List View Switcher */}
                <div className="inline-flex items-center p-1 rounded-full bg-[#1B1A18] border border-[#2E2C29]">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-[#C2A47E] text-[#111110]'
                        : 'bg-transparent text-[#A39D93] hover:text-[#EDE8DF]'
                    }`}
                  >
                    <LuLayoutGrid className="w-3.5 h-3.5" />
                    Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-[0.1em] cursor-pointer transition-colors ${
                      viewMode === 'list'
                        ? 'bg-[#C2A47E] text-[#111110]'
                        : 'bg-transparent text-[#A39D93] hover:text-[#EDE8DF]'
                    }`}
                  >
                    <LuList className="w-3.5 h-3.5" />
                    List
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* RISING CURVED LIGHT SHEET */}
        <section className="section-sheet-light relative z-20 -mt-8 pt-8 sm:pt-10 pb-24 sm:pb-28">
          {/* Sheet Drag Handle */}
          <div className="flex justify-center mb-8 sm:mb-10" aria-hidden="true">
            <span className="w-16 h-1.5 rounded-full bg-line-strong" />
          </div>

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <AnimatePresence mode="wait">
              {viewMode === 'grid' ? (
                <motion.div
                  key={`archive-grid-${activeFilter}`}
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.985 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch"
                >
                  {filteredProjects.map((project, index) => (
                    <ProjectArchiveCard
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key={`archive-list-${activeFilter}`}
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.985 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  {filteredProjects.map((project, index) => (
                    <ProjectArchiveRow
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
