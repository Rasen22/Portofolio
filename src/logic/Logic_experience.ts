// Experience/Timeline Logic — Verified Authentic Milestones (Aligned with Desain B/C/D)
import { TimelineData, Milestone } from '@/types/experience';

export interface EnrichedMilestone extends Milestone {
  organization: string;
  tags: string[];
}

export interface EnrichedTimelineData extends Omit<TimelineData, 'milestones'> {
  milestones: EnrichedMilestone[];
}

export const timelineData: EnrichedTimelineData = {
  header: {
    title: 'My Life Journey Milestones',
    subtitle: 'A chronological look at where I studied, designed, engineered, and delivered real-world digital products.',
  },
  milestones: [
    {
      id: '1',
      date: 'SEP 2023',
      month: 'SEP',
      year: '2023',
      title: 'Information Systems Undergraduate',
      organization: 'Universitas Nasional',
      description:
        'Pursuing a Bachelor\'s degree in Information Systems with a 3.88 / 4.00 GPA, focusing on UI/UX engineering, web architecture, and human-centered digital products.',
      image: '/Assets/Profile/Profile1.jpg',
      imageAlt: 'Universitas Nasional journey',
      isOngoing: true,
      position: 'left',
      tags: ['GPA 3.88 / 4.00', 'Information Systems', 'Jakarta'],
    },
    {
      id: '2',
      date: 'MAY 2025',
      month: 'MAY',
      year: '2025',
      title: 'UF | Software Programming Club',
      organization: 'Universitas Nasional — SPC',
      description:
        'Active core member collaborating on competitive programming, modern web engineering workshops, and open-source software initiatives with fellow developers.',
      image: '/Assets/Profile/Profile2.jpg',
      imageAlt: 'Software Programming Club',
      isOngoing: true,
      position: 'right',
      tags: ['Community', 'Open Source', 'Competitive Coding'],
    },
    {
      id: '3',
      date: 'JUL 2025',
      month: 'JUL',
      year: '2025',
      title: 'Frontend Developer — Website SagawaGroup',
      organization: 'Sagawa Group',
      description:
        'Engineered a high-speed culinary partnership platform covering RM Mas Gaw, Warnas, and Dapur Supply Chain using Astro, Tailwind CSS, and AstraDB.',
      image: '/Assets/Project/sagawa.project1.png',
      imageAlt: 'SagawaGroup website homepage',
      isOngoing: false,
      position: 'left',
      tags: ['Astro', 'Tailwind CSS', 'AstraDB'],
    },
    {
      id: '4',
      date: 'SEP 2025',
      month: 'SEP',
      year: '2025',
      title: 'UI/UX Designer — Website AwaConstruction',
      organization: 'Awa Construction',
      description:
        'Designed an end-to-end construction company digital experience in Figma anchored on three pillars: Trust Building, Service Clarity, and Social Proof.',
      image: '/Assets/Project/awa.project1.png',
      imageAlt: 'AwaConstruction UI/UX design',
      isOngoing: false,
      position: 'right',
      tags: ['Figma', 'Design System', 'Prototyping'],
    },
    {
      id: '5',
      date: 'NOV 2025',
      month: 'NOV',
      year: '2025',
      title: 'Full Stack Developer Intern',
      organization: 'PT Adiwarna Pratama',
      description:
        'Built an integrated digital attendance and automated HR payroll system with Laravel, PHP, and MySQL — cutting manual HR processing by 80% and deployed on cPanel with 99% uptime.',
      image: '/Assets/Project/adiwarna.project1.png',
      imageAlt: 'PT Adiwarna Pratama attendance & HR system',
      isOngoing: false,
      position: 'left',
      tags: ['Laravel', 'PHP', 'MySQL', 'cPanel'],
    },
    {
      id: '6',
      date: 'JAN 2026',
      month: 'JAN',
      year: '2026',
      title: 'Full Stack Web Developer Intern',
      organization: 'PT Bolia Mitra Utama',
      description:
        'Designing in Figma and developing a responsive corporate platform plus a custom CMS admin dashboard using Next.js & TypeScript (95+ PageSpeed, 70% faster content updates).',
      image: '/Assets/Project/bolia.project1.png',
      imageAlt: 'PT Bolia Mitra Utama corporate platform',
      isOngoing: true,
      position: 'right',
      tags: ['Next.js', 'TypeScript', 'Figma', 'CMS'],
    },
  ],
};

export const useExperienceLogic = () => {
  const getMilestonesByPosition = (position: 'left' | 'right'): EnrichedMilestone[] =>
    timelineData.milestones.filter((m) => m.position === position);

  const getOngoingMilestones = (): EnrichedMilestone[] =>
    timelineData.milestones.filter((m) => m.isOngoing);

  return {
    timelineData,
    getMilestonesByPosition,
    getOngoingMilestones,
  };
};

export default { timelineData, useExperienceLogic };
