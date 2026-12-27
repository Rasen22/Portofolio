// About Page Logic — Verified Personal Metadata & Narrative
export const aboutData = {
  breadcrumb: {
    home: 'Home',
    current: 'About Me',
  },
  title: {
    text: 'About',
    highlight: 'Me',
  },
  experienceBadge: {
    value: '1+',
    label: 'Years of Experience',
  },
  gpaBadge: {
    value: '3.88',
    label: 'GPA / 4.00',
  },
  description: [
    "I'm a UI/UX Designer and Front-end Developer pursuing my Bachelor's degree in Information Systems at Universitas Nasional (GPA: 3.88 / 4.00). I love the exact moment a wireframe stops being a static drawing and comes alive as a smooth, responsive interface in the browser.",
    'With hands-on experience at Sagawa Group, PT Adiwarna Pratama, and PT Bolia Mitra Utama, I bridge visual design in Figma with clean engineering in React, Next.js, Astro, and Laravel — starting from real user needs and turning every decision into measurable clarity and speed.',
  ],
  quote: {
    text: '“Designing digital experiences that connect',
    highlight: 'people with purpose.”',
  },
  pillars: [
    {
      number: '01',
      title: 'User-Centered UI/UX',
      desc: 'Structured visual hierarchy, design systems, and interactive Figma prototypes grounded in real user journeys.',
    },
    {
      number: '02',
      title: 'Smooth Modern Frontend',
      desc: 'Responsive, high-contrast interfaces built with Next.js, React, Astro, TypeScript, and fluid micro-interactions.',
    },
    {
      number: '03',
      title: 'Full-Stack Thinking',
      desc: 'Comfortable shipping end-to-end systems with Laravel, PHP, PostgreSQL, MySQL, and production cPanel deployment.',
    },
  ],
  personalDetails: {
    title: 'Personal Profile',
    items: [
      { label: 'LOCATION', value: 'Jakarta Selatan, ID' },
      { label: 'EDUCATION', value: 'Universitas Nasional — Information Systems' },
      { label: 'ACADEMIC GPA', value: '3.88 / 4.00 (Ongoing)' },
      { label: 'LANGUAGES', value: 'Indonesian (Native), English (Professional)' },
      { label: 'INTERESTS', value: 'Calisthenics, Open Source, Video Editing' },
    ],
  },
  buttons: {
    download: 'Download CV',
    contact: 'Get in Touch',
  },
};

export const useAboutLogic = () => ({ aboutData });

const logicAbout = { aboutData, useAboutLogic };

export default logicAbout;
