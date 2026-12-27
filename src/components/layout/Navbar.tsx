'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { LuSun, LuMoon, LuArrowUpRight, LuMenu, LuX, LuChevronDown } from 'react-icons/lu';
import { projectData } from '@/logic/Logic_project';
import { navLinks, useNavbarLogic } from '@/logic/Logic_navbar';
import { useTheme } from '@/components/ui/ThemeProvider';
import { AtelierButton } from '@/components/ui/InteractivePrimitives';

export default function Navbar() {
  const {
    isScrolled,
    isMenuOpen,
    setIsMenuOpen,
    isProjectDropdownOpen,
    openDropdown,
    closeDropdownDelayed,
    dropdownRef,
    isActive,
  } = useNavbarLogic();

  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-[70] flex justify-center px-4 pt-4 pointer-events-none">
      <nav
        aria-label="Main navigation"
        className={`pointer-events-auto relative flex items-center justify-between gap-2 sm:gap-3 px-2 py-2 rounded-full transition-all duration-300 w-full max-w-[960px] md:w-auto bg-nav backdrop-blur-[18px] border ${isScrolled ? 'shadow-gallery border-line-strong' : 'border-line'
          }`}
      >
        {/* Mobile Active Route Label (zero logo/brand left of Home) */}
        <span className="md:hidden pl-3.5 text-[11px] font-mono uppercase tracking-[0.16em] whitespace-nowrap text-primary">
          {navLinks.find((link) => isActive(link.href))?.name ?? 'Menu'}
        </span>

        {/* Desktop Nav Links — starts directly with Home */}
        <ul className="hidden md:flex items-center gap-0.5 list-none m-0 p-0">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li
                key={link.name}
                ref={link.hasDropdown ? dropdownRef : undefined}
                className="relative"
                onMouseEnter={link.hasDropdown ? openDropdown : undefined}
                onMouseLeave={link.hasDropdown ? closeDropdownDelayed : undefined}
              >
                <Link
                  href={link.href}
                  className={`relative flex items-center gap-1 px-4 py-2 rounded-full text-[13px] font-medium tracking-[-0.005em] whitespace-nowrap ${active ? 'transition-transform duration-200 hover:-translate-y-0.5 text-background' : 'nav-editorial-link'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="atelier-active-nav"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-full z-0 bg-primary"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    {link.name}
                    {link.hasDropdown && (
                      <LuChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${isProjectDropdownOpen ? 'rotate-180' : ''
                          }`}
                      />
                    )}
                  </span>
                </Link>

                {/* Editorial Works Preview Dropdown */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {isProjectDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+14px)] w-[540px] rounded-[24px] p-5 shadow-gallery-hover z-50 bg-surface border border-line-strong"
                      >
                        <div className="flex items-end justify-between pb-3.5 mb-3.5 hairline-b">
                          <div>
                            <p className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-muted">
                              Index Preview
                            </p>
                            <h4 className="text-lg font-jakarta font-semibold tracking-[-0.02em] text-primary">
                              Selected <span className="font-serif italic font-normal text-xl">Works</span>
                            </h4>
                          </div>
                          <AtelierButton href="/project" variant="outline" size="sm">
                            <span>All Works</span>
                            <LuArrowUpRight className="w-3.5 h-3.5" />
                          </AtelierButton>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {projectData.projects.slice(0, 4).map((project, idx) => (
                            <Link
                              key={project.id}
                              href={`/project/${project.id}`}
                              data-cursor="VIEW ↗"
                              className="group/item atelier-card flex items-center gap-3 p-2.5 !rounded-[16px]"
                            >
                              <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-line">
                                <Image
                                  src={project.image}
                                  alt={project.title}
                                  fill
                                  sizes="280px"
                                  className="object-cover object-left-top transition-transform duration-500 group-hover/item:scale-105"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span
                                  className={`block text-[9.5px] font-mono uppercase tracking-[0.12em] mb-0.5 ${project.status === 'completed' ? 'text-emerald' : 'text-accent'
                                    }`}
                                >
                                  0{idx + 1} · {project.status === 'completed' ? 'Completed' : 'In Progress'}
                                </span>
                                <h5 className="text-[12.5px] font-semibold truncate transition-colors text-primary group-hover/item:text-[var(--accent)]">
                                  {project.title}
                                </h5>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            );
          })}
        </ul>

        {/* Subtle Architectural Separator */}
        <span
          aria-hidden="true"
          className="hidden md:block w-px h-5 mx-1 bg-line"
        />

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Matte Obsidian Dark Mode' : 'Warm Alabaster Light Mode'}
            className="atelier-btn-icon w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
          >
            {mounted ? (
              theme === 'light' ? (
                <LuMoon className="w-4 h-4" />
              ) : (
                <LuSun className="w-4 h-4" />
              )
            ) : (
              <LuMoon className="w-4 h-4" />
            )}
          </button>

          <AtelierButton
            href="/contact"
            variant="accent"
            size="sm"
            className="hidden lg:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <LuArrowUpRight className="w-3.5 h-3.5" />
          </AtelierButton>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden atelier-btn-icon w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
          >
            {isMenuOpen ? <LuX className="w-4 h-4" /> : <LuMenu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden pointer-events-auto fixed top-[74px] left-4 right-4 rounded-[24px] p-3 shadow-gallery-hover z-[69] bg-surface border border-line-strong"
          >
            <div className="flex flex-col divide-y divide-line">
              {navLinks.map((link, idx) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 text-[15px] font-medium transition-colors ${active ? 'text-accent' : 'text-primary'
                      }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-muted">
                        0{idx + 1}
                      </span>
                      <span className={active ? 'font-serif italic text-xl' : ''}>{link.name}</span>
                    </span>
                    <LuArrowUpRight className="w-4 h-4 opacity-60" />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
