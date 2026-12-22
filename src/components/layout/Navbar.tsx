'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { LuSun, LuMoon, LuArrowUpRight, LuMenu, LuX, LuChevronDown } from 'react-icons/lu';
import { projectData } from '@/logic/Logic_project';
import { navLinks, useNavbarLogic } from '@/logic/Logic_navbar';
import { useTheme } from '@/components/ui/ThemeProvider';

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
    <header className="fixed top-0 left-0 right-0 z-[70] flex justify-center px-4 pt-3.5 sm:pt-4 pointer-events-none">
      <motion.nav
        aria-label="Main navigation"
        initial={{ y: -12, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto relative flex items-center justify-between gap-2 sm:gap-4 px-2.5 sm:px-3 py-2 rounded-full transition-all duration-300 w-full max-w-[1040px] md:w-auto ${
          isScrolled ? 'shadow-studio' : ''
        }`}
        style={{
          background: 'var(--bg-glass)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${isScrolled ? 'var(--border-strong)' : 'var(--border-subtle)'}`,
        }}
      >
        {/* Mobile Current Page Label (FR Farhan brand removed) */}
        <span
          className="md:hidden pl-3 text-xs font-mono font-bold uppercase tracking-[0.14em] whitespace-nowrap"
          style={{ color: 'var(--text-primary)' }}
        >
          {navLinks.find((link) => isActive(link.href))?.name ?? 'Menu'}
        </span>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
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
                  className={`relative flex items-center gap-1 px-4 py-2 rounded-full text-[13px] font-semibold tracking-[0.01em] whitespace-nowrap ${
                    active ? 'transition-transform duration-200 hover:-translate-y-0.5' : 'nav-link-item'
                  }`}
                  style={active ? { color: '#070A14' } : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ background: 'var(--accent)' }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    {link.name}
                    {link.hasDropdown && (
                      <LuChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isProjectDropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </span>
                </Link>

                {/* Recent Projects Mega-Dropdown */}
                {link.hasDropdown && (
                  <AnimatePresence>
                    {isProjectDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+14px)] w-[540px] rounded-2xl p-4 shadow-studio z-50"
                        style={{
                          background: 'var(--bg-card-solid)',
                          border: '1px solid var(--border-strong)',
                        }}
                      >
                        <div
                          className="flex items-center justify-between pb-3 mb-3"
                          style={{ borderBottom: '1px solid var(--border-subtle)' }}
                        >
                          <div>
                            <p
                              className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em]"
                              style={{ color: 'var(--accent)' }}
                            >
                              Portfolio Preview
                            </p>
                            <h4
                              className="text-sm font-poppins font-bold"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              Recent Projects
                            </h4>
                          </div>
                          <Link
                            href="/project"
                            className="btn-secondary inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full"
                          >
                            View All
                            <LuArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {projectData.projects.slice(0, 4).map((project) => (
                            <Link
                              key={project.id}
                              href={`/project/${project.id}`}
                              className="group/item card-popup flex items-center gap-3 p-2 rounded-xl border border-transparent"
                              style={{ background: 'var(--bg-card)' }}
                            >
                              <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-[var(--border-subtle)]">
                                <Image
                                  src={project.image}
                                  alt={project.title}
                                  fill
                                  className="object-cover object-left-top transition-transform duration-500 group-hover/item:scale-110"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span
                                  className="inline-block text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded mb-1"
                                  style={{
                                    background:
                                      project.status === 'completed'
                                        ? 'var(--emerald-soft)'
                                        : 'var(--accent-soft)',
                                    color:
                                      project.status === 'completed'
                                        ? 'var(--emerald)'
                                        : 'var(--accent)',
                                  }}
                                >
                                  {project.status === 'completed' ? 'DONE' : 'IN PROGRESS'}
                                </span>
                                <h5
                                  className="text-xs font-bold truncate group-hover/item:text-[var(--accent)] transition-colors"
                                  style={{ color: 'var(--text-primary)' }}
                                >
                                  {project.title}
                                </h5>
                                <p
                                  className="text-[10px] truncate"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  {project.category}
                                </p>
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

        {/* Right Controls: Theme Toggle + CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light Warm Paper Mode' : 'Dark Midnight Studio Mode'}
            className="btn-icon w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
          >
            {mounted ? (
              <motion.span
                key={theme}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? (
                  <LuSun className="w-4 h-4" />
                ) : (
                  <LuMoon className="w-4 h-4" />
                )}
              </motion.span>
            ) : (
              <LuSun className="w-4 h-4" />
            )}
          </button>

          <Link
            href="/contact"
            className="btn-nav-cta hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wide"
          >
            Let&apos;s Talk
            <LuArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center cursor-pointer btn-icon"
            style={
              isMenuOpen
                ? { backgroundColor: 'var(--accent)', color: '#070A14', borderColor: 'var(--accent)' }
                : undefined
            }
          >
            {isMenuOpen ? <LuX className="w-4 h-4" /> : <LuMenu className="w-4 h-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden pointer-events-auto fixed top-[74px] left-4 right-4 rounded-2xl p-3 shadow-studio z-[69]"
            style={{
              background: 'var(--bg-card-solid)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
                    style={{
                      background: active ? 'var(--accent)' : 'transparent',
                      color: active ? '#070A14' : 'var(--text-primary)',
                    }}
                  >
                    <span>{link.name}</span>
                    <LuArrowUpRight className="w-4 h-4 opacity-70" />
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
