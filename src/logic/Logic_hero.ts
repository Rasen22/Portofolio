// Hero Logic — Clean Data & Shared Motion Specs
import { Variants } from 'framer-motion';

export const heroData = {
  badge: 'OPEN TO WORK — FREELANCE & FULL-TIME',
  greeting: "Hi, I'm",
  name: 'Farhan Rasendriya',
  role: 'UI/UX Designer & Front-end Developer',
  summary:
    'I craft smooth, human-centered interfaces and fast modern web applications — turning ambitious ideas into memorable digital products.',
  buttons: {
    download: 'Download CV',
    contact: "Let's Talk",
  },
  stats: [
    { value: '5+', label: 'Shipped Projects' },
    { value: '17+', label: 'Tech & Design Tools' },
    { value: '1+', label: 'Years Experience' },
    { value: '3.88', label: 'University GPA' },
  ],
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: custom * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const photoVariants: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 24 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.18,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const useHeroLogic = () => ({
  heroData,
  itemVariants,
  photoVariants,
});

const logicHero = { heroData, itemVariants, photoVariants, useHeroLogic };

export default logicHero;
