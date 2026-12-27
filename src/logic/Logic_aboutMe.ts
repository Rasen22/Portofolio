// AboutMe Homepage Section Logic
export const aboutMeData = {
  index: '01',
  eyebrow: 'Personal Profile',
  title: 'About',
  highlight: 'Me',
  description:
    "I'm a front-end developer and UI/UX designer studying Information Systems at Universitas Nasional (GPA 3.88). I blend thoughtful design in Figma with clean code in React, Next.js, Astro, and Laravel — turning complex requirements into crisp, engaging digital experiences.",
  image: '/Assets/Profile/Profile2.jpg',
  badge: 'GPA 3.88 / 4.00',
  badgeSub: 'Universitas Nasional',
  highlights: [
    { label: 'UI/UX Craft', value: 'Figma & Systems' },
    { label: 'Frontend Speed', value: 'Next.js & Astro' },
    { label: 'Full-Stack Ready', value: 'Laravel & SQL' },
  ],
  buttons: [
    { label: 'View Full Profile', href: '/about', variant: 'primary' as const },
    { label: 'My Experience', href: '/experience', variant: 'secondary' as const },
  ],
};

const logicAboutMe = { aboutMeData };

export default logicAboutMe;
