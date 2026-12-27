'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion';

/* =========================================================
   1. Scroll Progress Hairline (Minimal 2px Vermilion Rule)
   ========================================================= */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[95] pointer-events-none origin-left bg-accent"
    />
  );
}

/* =========================================================
   2. DrawLine (Architectural Hairline That Draws on Scroll)
   ========================================================= */
export function DrawLine({
  className = '',
  color = 'var(--border-subtle)',
  delay = 0,
}: {
  className?: string;
  color?: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: '0% 50%', backgroundColor: color }}
      className={`h-px w-full ${className}`}
    />
  );
}

/* =========================================================
   3. RevealText (Masked Editorial Line Reveal)
   ========================================================= */
export function RevealText({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.78, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* =========================================================
   4. AtelierButton (Kinetic Curtain-Fill + Dual Text Roll)
   ========================================================= */
export type AtelierButtonVariant =
  | 'ink'
  | 'cobalt'
  | 'accent'
  | 'outline'
  | 'on-dark'
  | 'on-dark-outline';

interface AtelierButtonProps {
  children: React.ReactNode;
  variant?: AtelierButtonVariant;
  href?: string;
  download?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  size?: 'sm' | 'md' | 'lg';
}

const ATELIER_BUTTON_VARIANTS: Record<AtelierButtonVariant, string> = {
  ink: 'atelier-btn-ink',
  cobalt: 'atelier-btn-cobalt',
  accent: 'atelier-btn-accent',
  outline: 'atelier-btn-outline',
  'on-dark': 'atelier-btn-on-dark',
  'on-dark-outline': 'atelier-btn-on-dark-outline',
};

export function AtelierButton({
  children,
  variant = 'ink',
  href,
  download,
  external,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  ariaLabel,
  size = 'md',
}: AtelierButtonProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-4 py-2 text-xs'
      : size === 'lg'
        ? 'px-8 py-4 text-sm'
        : 'px-6 py-3 text-[13.5px]';

  const classes = `atelier-btn ${ATELIER_BUTTON_VARIANTS[variant]} ${sizeClass} ${
    disabled ? 'opacity-65 pointer-events-none' : ''
  } ${className}`;

  const inner = (
    <span className="atelier-btn-content">
      <span className="atelier-btn-label">{children}</span>
      <span className="atelier-btn-label-hover" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  if (href) {
    if (download) {
      return (
        <a href={href} download={download} className={classes} aria-label={ariaLabel}>
          {inner}
        </a>
      );
    }
    if (external || href.startsWith('http') || href.startsWith('mailto:')) {
      return (
        <a
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          className={classes}
          aria-label={ariaLabel}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {inner}
    </button>
  );
}

/* =========================================================
   5. LiveJakartaClock (Editorial Masthead Timepiece)
   ========================================================= */
export function LiveJakartaClock({ className = '' }: { className?: string }) {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('');
      }
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`font-mono text-[11px] uppercase tracking-[0.14em] tabular-nums ${className}`}>
      Jakarta, ID{time ? ` · ${time} WIB` : ''}
    </span>
  );
}

/* =========================================================
   6. CountUpNumber (Smooth Cubic Ease-Out Metric Counter)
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
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}

/* =========================================================
   7. EditorialSectionHead (Grotesque + Instrument Serif)
   ========================================================= */
interface EditorialSectionHeadProps {
  index?: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  onDark?: boolean;
  className?: string;
}

export function EditorialSectionHead({
  index,
  eyebrow,
  title,
  italicWord,
  subtitle,
  onDark = false,
  className = '',
}: EditorialSectionHeadProps) {
  return (
    <div className={className}>
      <div
        className={`flex items-center gap-3 mb-4 font-mono text-[11px] uppercase tracking-[0.16em] ${
          onDark ? 'text-on-ink-muted' : 'text-muted'
        }`}
      >
        {index && (
          <span className="font-medium text-accent">
            {index}
          </span>
        )}
        <span
          className={`h-px w-6 ${onDark ? 'bg-[#EDE8DF]/[0.28]' : 'bg-line-strong'}`}
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`font-jakarta font-semibold tracking-[-0.035em] leading-[1.04] text-[clamp(2.25rem,4.8vw,3.85rem)] ${
          onDark ? 'text-on-ink' : 'text-primary'
        }`}
      >
        {title}{' '}
        {italicWord && (
          <span
            className={`font-serif italic font-normal tracking-[-0.01em] text-[1.12em] ${
              onDark ? 'text-[#EDE8DF]' : 'text-primary'
            }`}
          >
            {italicWord}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-[15.5px] sm:text-[17px] leading-[1.68] max-w-[54ch] ${
            onDark ? 'text-on-ink-muted' : 'text-secondary'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* =========================================================
   8. EditorialSeal (Refined Rotating Studio Monogram Seal)
   ========================================================= */
export function EditorialSeal({
  size = 112,
  href = '#contact-cta',
  className = '',
}: {
  size?: number;
  href?: string;
  className?: string;
}) {
  const { scrollYProgress } = useScroll();
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <motion.a
      href={href}
      aria-label="Scroll to contact collaboration section"
      style={{ width: size, height: size, rotate: scrollRotate }}
      className={`block relative select-none cursor-pointer group transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="w-full h-full rounded-full flex items-center justify-center shadow-gallery bg-ink border border-[#EDE8DF]/[0.16]">
        <svg viewBox="0 0 150 150" className="w-full h-full animate-spin-slow" aria-hidden="true">
          <defs>
            <path
              id="editorialSealPath"
              d="M75,75 m-54,0 a54,54 0 1,1 108,0 a54,54 0 1,1 -108,0"
            />
          </defs>
          <text
            fontFamily="'IBM Plex Mono', monospace"
            fontWeight="500"
            fontSize="10.2"
            letterSpacing="2.8"
            fill="#EDE8DF"
          >
            <textPath href="#editorialSealPath">
              AVAILABLE · FREELANCE · FULL-TIME ·{' '}
            </textPath>
          </text>
        </svg>
        <span className="absolute w-2.5 h-2.5 rounded-full transition-transform duration-300 group-hover:scale-125 bg-accent" />
      </div>
    </motion.a>
  );
}

/* =========================================================
   Backwards-Compatible Thin Aliases (Zero Shake / Pure Pop-Up)
   ========================================================= */
export function TiltSpotlightCard({
  children,
  className = '',
  onClick,
  style,
  dataCursor,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
  spotlightColor?: string;
  style?: React.CSSProperties;
  dataCursor?: string;
}) {
  return (
    <div
      onClick={onClick}
      style={style}
      data-cursor={dataCursor}
      className={`atelier-card relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

export function MagneticButton({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  return <div className={`inline-flex ${className}`}>{children}</div>;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  className = '',
}: {
  index?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <EditorialSectionHead
      index={index}
      eyebrow={eyebrow}
      title={title}
      italicWord={highlight}
      subtitle={subtitle}
      className={className}
    />
  );
}

/* =========================================================
   9. ScrollRevealWords (Word-by-Word Scroll Scrub Illumination)
   ========================================================= */
function ScrollWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

export function ScrollRevealWords({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 88%', 'end 48%'],
  });
  const words = text.split(' ');

  return (
    <p ref={containerRef} className={`relative ${className}`}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = Math.min(1, start + 1.4 / words.length);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

/* =========================================================
   10. ScrollExpandStage (Inset Rounded Portal -> Expanded Stage)
   ========================================================= */
export function ScrollExpandStage({
  id,
  children,
  endRadius = 0,
  className = '',
  innerClassName = '',
  style,
}: {
  id?: string;
  children: React.ReactNode;
  endRadius?: number;
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
}) {
  const wrapperRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'start 22%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 1], [0.92, 1]);
  const borderRadius = useTransform(smoothProgress, [0, 1], [48, endRadius]);

  return (
    <section
      id={id}
      ref={wrapperRef}
      className={`relative overflow-x-clip ${className}`}
    >
      <motion.div
        style={{ scale, borderRadius, transformOrigin: 'center top', ...style }}
        className={`relative w-full overflow-hidden will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </section>
  );
}

/* =========================================================
   11. VelocityMarquee (Scroll-Velocity Reactive Seamless Track)
   ========================================================= */
export function VelocityMarquee({
  children,
  baseVelocity = -2.2,
  className = '',
}: {
  children: React.ReactNode;
  /** Percentage of total 4-copy track width moved per second (negative = left) */
  baseVelocity?: number;
  className?: string;
}) {
  const baseX = useMotionValue(0);
  const isHoveredRef = useRef(false);
  const directionFactor = useRef<number>(baseVelocity < 0 ? -1 : 1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 380,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 2.4], {
    clamp: false,
  });

  const x = useTransform(baseX, (v) => {
    const wrapped = ((((v + 25) % 25) + 25) % 25) - 25;
    return `${wrapped}%`;
  });

  useAnimationFrame((_, delta) => {
    if (isHoveredRef.current) return;
    const dt = Math.min(delta, 64) / 1000;
    const speedMag = Math.abs(baseVelocity);
    const vf = velocityFactor.get();

    if (vf < -0.15) {
      directionFactor.current = baseVelocity < 0 ? 1 : -1;
    } else if (vf > 0.15) {
      directionFactor.current = baseVelocity < 0 ? -1 : 1;
    }

    const boost = Math.min(Math.abs(vf), 3.5);
    const moveBy = directionFactor.current * (speedMag + speedMag * boost) * dt;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      className={`overflow-hidden marquee-mask ${className}`}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   12. ParallaxImageWindow (Inner Scroll Drift, Locked Outer Frame)
   ========================================================= */
export function ParallaxImageWindow({
  src,
  alt,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  aspectClass = 'aspect-[16/10]',
  roundedClass = 'rounded-[18px]',
  imgClassName = '',
  className = '',
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  aspectClass?: string;
  roundedClass?: string;
  imgClassName?: string;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <div
      ref={frameRef}
      className={`relative ${aspectClass} w-full shrink-0 overflow-hidden ${roundedClass} bg-stone border border-line ${className}`}
    >
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -top-4 -bottom-4 will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          loading="eager"
          priority={priority}
          sizes={sizes}
          className={`object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.04] ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}

/* =========================================================
   13. ScrollKineticRibbon (Scroll-Scrubbed Horizontal Type Band)
   ========================================================= */
export function ScrollKineticRibbon({
  items,
  direction = -1,
  onDark = false,
  className = '',
}: {
  items: string[];
  direction?: 1 | -1;
  onDark?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction < 0 ? ['2%', '-16%'] : ['-16%', '2%']
  );

  const repeated = [...items, ...items, ...items];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative w-full overflow-hidden py-5 select-none border-y ${
        onDark ? 'border-[#EDE8DF]/[0.12]' : 'border-line'
      } ${className}`}
    >
      <motion.div
        style={{ x }}
        className="flex items-center gap-8 sm:gap-12 whitespace-nowrap w-max will-change-transform"
      >
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="inline-flex items-center gap-8 sm:gap-12">
            <span
              className={`font-jakarta font-bold uppercase tracking-[-0.03em] text-2xl sm:text-4xl ${
                idx % 2 === 1
                  ? onDark
                    ? 'text-outline-ghost'
                    : 'text-outline-cobalt'
                  : onDark
                    ? 'text-[#EDE8DF]'
                    : 'text-primary'
              }`}
            >
              {label}
            </span>
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                idx % 2 === 0 ? 'bg-accent' : 'bg-cobalt'
              }`}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* =========================================================
   14. ScrollInOut (Smooth Bidirectional Scroll In & Out)
   ========================================================= */
export function ScrollInOut({
  children,
  className = '',
  innerClassName = '',
  distance = 40,
  exitDistance = 26,
  scaleFrom = 0.96,
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  distance?: number;
  exitDistance?: number;
  scaleFrom?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'end 6%'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const y = useTransform(smooth, [0, 0.14, 0.86, 1], [distance, 0, 0, -exitDistance]);
  const scale = useTransform(smooth, [0, 0.14, 0.86, 1], [scaleFrom, 1, 1, 0.975]);
  const opacity = useTransform(smooth, [0, 0.12, 0.88, 1], [0.48, 1, 1, 0.55]);

  if (prefersReduced) {
    return (
      <div ref={ref} className={`relative ${className}`}>
        <div className={innerClassName}>{children}</div>
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{ y, scale, opacity }}
        className={`will-change-transform ${innerClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
