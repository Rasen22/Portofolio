'use client';

import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  useTransform,
} from 'framer-motion';

/* =========================================================
   1. Scroll Progress Bar (Top Viewport Indicator)
   ========================================================= */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        background: 'linear-gradient(90deg, #1B3A8C 0%, #FF7A30 60%, #FFB070 100%)',
      }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[90] pointer-events-none"
    />
  );
}

/* =========================================================
   2. CountUpNumber (Desain D Inspired Animated Metric)
   ========================================================= */
interface CountUpNumberProps {
  value: string | number;
  className?: string;
  duration?: number;
}

export function CountUpNumber({
  value,
  className = '',
  duration = 750,
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const raw = String(value);

  // Extract leading number (integer or decimal) and trailing suffix (e.g., "+", "%", "x")
  const match = raw.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const [display, setDisplay] = useState(raw);

  useEffect(() => {
    if (!isInView || !match) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(raw);
      return;
    }

    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const hasDecimal = match[1].includes('.');
    const decimals = hasDecimal ? match[1].split('.')[1].length : 0;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${hasDecimal ? current.toFixed(decimals) : Math.round(current)}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(raw);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, raw, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/* =========================================================
   3. TiltSpotlightCard (Minimalist Pop-Up Card — Zero Shake)
   ========================================================= */
interface TiltSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
  spotlightColor?: string;
  style?: React.CSSProperties;
}

export function TiltSpotlightCard({
  children,
  className = '',
  onClick,
  style,
}: TiltSpotlightCardProps) {
  return (
    <div
      onClick={onClick}
      style={style}
      className={`card-popup relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

/* =========================================================
   4. MagneticButton (Stable Wrapper — Zero Cursor Jitter)
   ========================================================= */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
}: MagneticButtonProps) {
  return <div className={`inline-flex ${className}`}>{children}</div>;
}

/* =========================================================
   5. SectionHeader (Unified Editorial Index Header)
   ========================================================= */
interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full mb-5 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] ${
          isCenter ? 'mx-auto' : ''
        }`}
        style={{
          background: 'var(--accent-soft)',
          color: 'var(--accent)',
          border: '1px solid var(--accent-border)',
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
        {index && <span className="opacity-75">{index} {'//'}</span>}
        <span>{eyebrow}</span>
      </div>

      <h2
        className="font-poppins font-bold tracking-[-0.035em] leading-[1.08]"
        style={{
          fontSize: 'clamp(2rem, 4.4vw, 3.4rem)',
          color: 'var(--text-primary)',
        }}
      >
        {title}{' '}
        {highlight && (
          <span className="text-gradient-accent font-semibold">{highlight}</span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            isCenter ? 'mx-auto' : ''
          }`}
          style={{ color: 'var(--text-secondary)', maxWidth: '58ch' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/* =========================================================
   6. RotatingStamp (Desain D Signature Circular Stamp)
   ========================================================= */
interface RotatingStampProps {
  className?: string;
  size?: number;
  label?: string;
  href?: string;
}

export function RotatingStamp({
  className = '',
  size = 136,
  label = 'FREELANCE • FULL-TIME • AVAILABLE • ',
  href = '#contact-cta',
}: RotatingStampProps) {
  const { scrollYProgress } = useScroll();
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 240]);

  return (
    <motion.a
      href={href}
      aria-label="Available for freelance and full-time opportunities"
      style={{ width: size, height: size, rotate: scrollRotate }}
      className={`block relative select-none cursor-pointer group transition-transform duration-300 hover:-translate-y-1 hover:scale-105 ${className}`}
    >
      <div
        className="w-full h-full rounded-full flex items-center justify-center shadow-glow-accent"
        style={{
          background: 'var(--accent)',
          border: '2px solid var(--bg-primary)',
        }}
      >
        <svg
          viewBox="0 0 150 150"
          className="w-full h-full animate-spin-slow"
          aria-hidden="true"
        >
          <defs>
            <path
              id="stampCirclePath"
              d="M75,75 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
            />
          </defs>
          <text
            fontFamily="'JetBrains Mono', monospace"
            fontWeight="700"
            fontSize="11.6"
            letterSpacing="2.3"
            fill="#070A14"
          >
            <textPath href="#stampCirclePath">{label}</textPath>
          </text>
        </svg>
        <div
          className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <svg
            width={size * 0.28}
            height={size * 0.28}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#070A14"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </div>
      </div>
    </motion.a>
  );
}
