// Skill Logic — Complete & Verified Icon Paths
import { Variants } from 'framer-motion';

export interface SkillItem {
  name: string;
  icon: string;
  /** True for dark-ink icons that need a light well for high contrast in dark mode */
  lightWell?: boolean;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const skillData = {
  index: '02',
  badge: 'Tech Stack',
  title: 'Skills &',
  highlight: 'Tools',
  subtitle: 'Technologies and creative tools I use daily to craft fast, accessible, and expressive digital experiences.',
  categories: [
    {
      title: 'Web Development & Deployment',
      subtitle: 'Frontend frameworks, backend APIs, databases & cloud hosting',
      skills: [
        { name: 'LARAVEL', icon: '/Assets/Icon/laravel.png' },
        { name: 'PHP', icon: '/Assets/Icon/php.png', lightWell: true },
        { name: 'NEXT.JS', icon: '/Assets/Icon/nextjs_icon_dark (1).png', lightWell: true },
        { name: 'ASTRO', icon: '/Assets/Icon/astro-icon-dark.png', lightWell: true },
        { name: 'TYPESCRIPT', icon: '/Assets/Icon/typescript.png' },
        { name: 'REACT.JS', icon: '/Assets/Icon/react.js.png' },
        { name: 'REACT QUERY', icon: '/Assets/Icon/react-query.png' },
        { name: 'TAILWIND CSS', icon: '/Assets/Icon/tailwindcss.png' },
        { name: 'MYSQL', icon: '/Assets/Icon/mysql-icon-dark.png', lightWell: true },
        { name: 'POSTGRESQL', icon: '/Assets/Icon/postgresql.png' },
        { name: 'XAMPP', icon: '/Assets/Icon/xampp.png' },
        { name: 'GITHUB', icon: '/Assets/Icon/github.png', lightWell: true },
        { name: 'CPANEL', icon: '/Assets/Icon/cP_orange.png' },
      ],
    },
    {
      title: 'Design & Productivity Tools',
      subtitle: 'Interface systems, visual prototyping & documentation workflow',
      skills: [
        { name: 'FIGMA', icon: '/Assets/Icon/figma.png' },
        { name: 'CANVA', icon: '/Assets/Icon/canva.png' },
        { name: 'POWERPOINT', icon: '/Assets/Icon/powerpoint.png' },
        { name: 'WORD', icon: '/Assets/Icon/word.png' },
        { name: 'EXCEL', icon: '/Assets/Icon/excel.png' },
      ],
    },
  ] as SkillCategory[],
};

export const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export const headerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export const circleVariants: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.05,
      duration: 0.3,
      ease: 'easeOut',
    },
  }),
};

export default { skillData, sectionVariants, headerVariants, circleVariants };
