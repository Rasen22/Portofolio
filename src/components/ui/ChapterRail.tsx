'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSmoothScroll } from './SmoothScrollProvider';

const CHAPTERS = [
  { id: 'home', num: '01', label: 'Hero' },
  { id: 'about-me', num: '02', label: 'About' },
  { id: 'skills', num: '03', label: 'Stack' },
  { id: 'project', num: '04', label: 'Works' },
  { id: 'contact-cta', num: '05', label: 'Contact' },
];

export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>('home');
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const sections = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const handleScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.42;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 280;
      if (nearBottom) {
        setActiveId(CHAPTERS[CHAPTERS.length - 1].id);
        return;
      }
      let current = CHAPTERS[0].id;
      for (const el of sections) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    const observer = new IntersectionObserver(
      () => {
        handleScroll();
      },
      { threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.aside
      aria-label="Page chapters"
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-[55] flex-col items-center gap-1.5 p-2 rounded-full shadow-gallery bg-nav backdrop-blur-[16px] border border-line"
    >
      {CHAPTERS.map((ch) => {
        const active = activeId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => scrollTo(`#${ch.id}`, 0)}
            aria-label={`Jump to ${ch.label}`}
            className={`group relative flex items-center justify-center w-8 h-8 rounded-full cursor-pointer transition-colors ${
              active ? 'bg-accent text-accent-fg' : 'bg-transparent text-muted'
            }`}
          >
            <span className="font-mono text-[9.5px] font-medium tracking-[0.04em]">
              {ch.num}
            </span>

            {/* Floating Hover Tooltip */}
            <span className="pointer-events-none opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 absolute right-[calc(100%+12px)] px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-[0.14em] whitespace-nowrap shadow-gallery bg-ink text-[#EDE8DF] border border-[#EDE8DF]/[0.14]">
              {ch.num} · {ch.label}
            </span>
          </button>
        );
      })}
    </motion.aside>
  );
}
