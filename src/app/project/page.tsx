'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { LuArrowUpRight, LuExternalLink } from 'react-icons/lu';
import { Navbar, Footer } from '@/components/layout';
import { projectData, filterProjects, type ProjectFilter } from '@/logic/Logic_project';
import { TiltSpotlightCard } from '@/components/ui';

export default function ProjectPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const filteredProjects = filterProjects(projectData.projects, activeFilter);

  const filterOptions: { label: string; value: ProjectFilter; count: number }[] = [
    { label: 'All Works', value: 'all', count: projectData.projects.length },
    {
      label: 'Completed',
      value: 'completed',
      count: projectData.projects.filter((p) => p.status === 'completed').length,
    },
    {
      label: 'In Progress',
      value: 'on-process',
      count: projectData.projects.filter((p) => p.status === 'on-process').length,
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
        {/* Blueprint Grid Pattern */}
        <div
          aria-hidden="true"
          className="pattern-grid absolute inset-x-0 top-0 h-[520px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-12 w-[380px] h-[380px] rounded-full blur-[130px] opacity-20"
          style={{ background: 'var(--accent)' }}
        />

        <section className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-36">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mb-10"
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
              Portfolio Archive
            </span>

            <h1
              className="font-poppins font-bold tracking-[-0.04em] leading-[1.04]"
              style={{
                fontSize: 'clamp(2.4rem, 5.6vw, 4.2rem)',
                color: 'var(--text-primary)',
              }}
            >
              Selected <span className="text-gradient-accent font-light">Projects</span>
            </h1>

            <p className="mt-4 text-base sm:text-[17px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {projectData.subtitle}
            </p>
          </motion.div>

          {/* Animated Sliding Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 mb-12" role="tablist" aria-label="Filter projects by status">
            {filterOptions.map((opt) => {
              const active = activeFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(opt.value)}
                  className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide cursor-pointer ${
                    active ? '' : 'btn-filter-idle'
                  }`}
                  style={active ? { color: '#070A14', border: '1px solid transparent', background: 'transparent' } : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-10 shadow-glow-accent"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {opt.label}
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-mono"
                      style={{
                        background: active ? 'rgba(7,10,20,0.16)' : 'var(--bg-primary)',
                        color: active ? '#070A14' : 'var(--text-muted)',
                      }}
                    >
                      {opt.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bento + Editorial Projects Grid (Desain D Inspired) */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isFeatured = activeFilter === 'all' && index === 0;
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={isFeatured ? 'md:col-span-2' : ''}
                  >
                    <Link href={`/project/${project.id}`} className="block h-full">
                      <TiltSpotlightCard className="group h-full flex flex-col glass-panel rounded-[26px] p-3.5 sm:p-4">
                        {/* Image Frame */}
                        <div
                          className={`relative w-full rounded-[18px] overflow-hidden mb-5 ${
                            isFeatured ? 'aspect-[16/9] md:aspect-[2/1]' : 'aspect-[16/10]'
                          }`}
                          style={{ border: '1px solid var(--border-subtle)' }}
                        >
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes={isFeatured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
                            className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#070A14]/45 via-transparent to-transparent"
                          />
                          <span
                            className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider backdrop-blur-md"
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
                          {isFeatured && (
                            <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#070A14]/75 text-[#F5EFE6] backdrop-blur-md border border-white/15">
                              ★ Featured
                            </span>
                          )}
                        </div>

                        {/* Content */}
                        <div className="px-1.5 pb-1 flex flex-col flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span
                                className="text-[10px] font-mono font-bold uppercase tracking-[0.14em]"
                                style={{ color: 'var(--accent)' }}
                              >
                                {project.category}
                              </span>
                              <h2
                                className={`font-poppins font-bold mt-1 leading-snug transition-colors group-hover:text-[var(--accent)] ${
                                  isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'
                                }`}
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {project.title}
                              </h2>
                            </div>
                            <span className="card-arrow-badge w-9 h-9 rounded-full shrink-0 flex items-center justify-center">
                              <LuArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>

                          <p
                            className="mt-2.5 text-sm leading-relaxed flex-1"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {project.shortDescription}
                          </p>

                          <div className="mt-4 flex items-center justify-between gap-2 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                            <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
                              {project.tools.slice(0, isFeatured ? 4 : 2).map((t) => (
                                <span
                                  key={t.name}
                                  className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0"
                                  style={{
                                    background: 'var(--bg-primary)',
                                    color: 'var(--text-secondary)',
                                    border: '1px solid var(--border-subtle)',
                                  }}
                                >
                                  {t.name}
                                </span>
                              ))}
                              {project.tools.length > (isFeatured ? 4 : 2) && (
                                <span className="px-1.5 py-0.5 text-[11px] font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                                  +{project.tools.length - (isFeatured ? 4 : 2)}
                                </span>
                              )}
                            </div>

                            {project.websiteLink && (
                              <span
                                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold shrink-0"
                                style={{ color: 'var(--accent)' }}
                              >
                                Live
                                <LuExternalLink className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                        </div>
                      </TiltSpotlightCard>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
