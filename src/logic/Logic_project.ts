// Project Logic — Verified Assets & Enriched Case Study Metadata
import { Variants } from 'framer-motion';

export interface ProjectTool {
  name: string;
  icon: string;
  lightWell?: boolean;
}

export interface ProjectStat {
  value: string;
  label: string;
  note?: string;
}

export interface ProjectKeyFeature {
  title: string;
  description: string;
}

export interface ProjectInfoTiles {
  category?: string;
  status?: string;
  leadStack?: string;
  keyHighlight?: string;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  accentTone?: 'cobalt' | 'orange' | 'ink';
  shortDescription: string;
  detailSubtitle?: string;
  fullDescription: string;
  image: string;
  coverCaption?: string;
  link: string;
  status: 'completed' | 'on-process';
  workType: 'freelance' | 'internship';
  tools: ProjectTool[];
  stats: ProjectStat[];
  infoTiles?: ProjectInfoTiles;
  keyFeatures?: ProjectKeyFeature[];
  gallery: ProjectGalleryImage[];
  galleryFit?: 'cover' | 'contain';
  websiteLink?: string;
  prototypeLink?: string;
  isLive?: boolean;
}

export type ProjectFilter = 'all' | 'internship' | 'freelance';

export const projectData = {
  index: '03',
  eyebrow: 'Selected Works',
  title: 'Experience &',
  titleAccent: 'Projects',
  subtitle: 'A curated collection of production websites, UI/UX case studies, and full-stack systems built with craft and measurable impact.',
  loadMore: 'Explore All Projects',
  viewMoreDetail: 'View Case Study',
  viewMoreProjects: 'All Projects',
  backButton: 'Back to Projects',
  detailTitle: 'Overview & Challenge',
  toolsTitle: 'Tools & Tech',
  projects: [
    {
      id: '1',
      title: 'Website SagawaGroup',
      category: 'WEB DEVELOPMENT',
      accentTone: 'cobalt',
      shortDescription:
        'A lightning-fast culinary partnership platform covering RM Mas Gaw, Warnas, and Dapur Supply Chain using Astro, Tailwind CSS, and AstraDB.',
      fullDescription:
        'SagawaGroup.id — A modern culinary partnership platform built with Astro for instant static loading, Tailwind CSS for scalable design consistency, and AstraDB for flexible dynamic content management. Featuring responsive business opportunity cards (RM Mas Gaw, Warnas, Dapur Supply Chain), an interactive lazy-loaded gallery, and video showcases that guide prospective partners seamlessly from discovery to partnership inquiry.\n\nDriven by the belief that great technology feels invisible, every layout decision prioritizes speed, clarity, and effortless content management so business stakeholders stay focused on growth.',
      image: '/Assets/Project/sagawa.project1.png',
      link: '/project/1',
      status: 'completed' as const,
      workType: 'freelance' as const,
      tools: [
        { name: 'Astro', icon: '/Assets/Icon/astro-icon-dark.png', lightWell: true },
        { name: 'Tailwind CSS', icon: '/Assets/Icon/tailwindcss.png' },
        { name: 'AstraDB', icon: '/Assets/Icon/astradb.svg', lightWell: true },
      ],
      websiteLink: 'https://sagawagroup.id/',
      stats: [
        { value: '8+', label: 'PAGES BUILT' },
        { value: '1.5', label: 'MONTHS DURATION' },
        { value: '100%', label: 'CLIENT SATISFACTION' },
      ],
      gallery: [
        { src: '/Assets/Project/sagawa.project1.png', alt: 'SagawaGroup Homepage - Hero Section', caption: 'Homepage Hero & Partnership Positioning' },
        { src: '/Assets/Project/sagawa.project2.png', alt: 'SagawaGroup Tentang Kami - Company Profile', caption: 'Tentang Kami — Brand Story' },
        { src: '/Assets/Project/sagawa.project3.png', alt: 'SagawaGroup Visi Misi & Target Pasar', caption: 'Visi, Misi & Target Pasar' },
        { src: '/Assets/Project/sagawa.project4.png', alt: 'SagawaGroup Peluang Kemitraan', caption: 'Peluang Kemitraan Multi-Brand' },
        { src: '/Assets/Project/sagawa.project5.png', alt: 'SagawaGroup Menu Pilihan Terbaik', caption: 'Menu Pilihan Terbaik' },
        { src: '/Assets/Project/sagawa.project6.png', alt: 'SagawaGroup Gallery Interaktif', caption: 'Gallery Interaktif Outlet' },
        { src: '/Assets/Project/sagawa.project7.png', alt: 'SagawaGroup Kontak & Informasi', caption: 'Kontak & Informasi Kemitraan' },
      ],
    },
    {
      id: '2',
      title: 'Website AwaConstruction',
      category: 'UI/UX DESIGN',
      accentTone: 'orange',
      shortDescription:
        'End-to-end Figma UI/UX experience helping a construction firm earn client trust through clear service hierarchy and authentic proof.',
      fullDescription:
        'AWA Construction — A complete web experience designed in Figma around three strategic pillars: Trust Building through warm humanist storytelling, Service Clarity with structured renovation catalogs and workflow visualization, and Social Proof via detailed before-after project galleries.\n\nGrounded in an earthy neutral palette with terracotta warmth, clear sans-serif typography, modular auto-layout components, consistent design tokens, and interactive prototypes validating every user journey before engineering handoff.',
      image: '/Assets/Project/awa.project1.png',
      link: '/project/2',
      status: 'completed' as const,
      workType: 'freelance' as const,
      tools: [
        { name: 'Figma', icon: '/Assets/Icon/figma.png' },
      ],
      websiteLink: 'https://renovasi.sagawagroup.id/',
      stats: [
        { value: '10+', label: 'DESIGNED SCREENS' },
        { value: '2', label: 'MONTHS DURATION' },
        { value: '100%', label: 'CLIENT SATISFACTION' },
      ],
      gallery: [
        { src: '/Assets/Project/awa.project1.png', alt: 'AWA Construction - Proyek Detail', caption: 'Project Detail & Technical Specs' },
        { src: '/Assets/Project/awa.project2.png', alt: 'AWA Construction - Who We Are', caption: 'Who We Are — Trust Narrative' },
        { src: '/Assets/Project/awa.project3.png', alt: 'AWA Construction - Layanan Kami', caption: 'Layanan Kami & Workflow Clarity' },
        { src: '/Assets/Project/awa.project4.png', alt: 'AWA Construction - Hubungi Kami', caption: 'Hubungi Kami & Consultation Flow' },
        { src: '/Assets/Project/awa.project5.png', alt: 'AWA Construction - Proyek Unggulan', caption: 'Featured Portfolio Showcase' },
      ],
    },
    {
      id: '7',
      title: 'Amertarva Learning Platform',
      category: 'UI/UX DESIGN',
      accentTone: 'cobalt',
      shortDescription:
        'Web and mobile Figma designs for a CMS-based learning platform, connecting teachers and students through assignments, online exams, and transparent grading.',
      detailSubtitle:
        'Figma UI/UX for a CMS-based learning platform that brings assignments, exams, and grading into one place for teachers and students.',
      fullDescription:
        'Amertarva Digital: a learning platform designed in Figma for both web and mobile, built around the daily routines of teachers and students. The challenge was to bring assignments, exams, and grading into a single, easy-to-follow experience, so teachers can manage coursework in one place and students always know what to do next.\n\nThe design covers the home page and landing page, role-based home screens for teachers and students, a complete exam flow, and result views for scores and grading. Supporting visual assets were produced in Canva to keep the interface consistent across pages.',
      image: '/Assets/Project/amertarva-showcase.png',
      coverCaption: 'FIG. 01 — LEARNING PLATFORM OVERVIEW',
      galleryFit: 'contain' as const,
      link: '/project/7',
      status: 'completed' as const,
      workType: 'freelance' as const,
      tools: [
        { name: 'Figma', icon: '/Assets/Icon/figma.png' },
        { name: 'Canva', icon: '/Assets/Icon/canva.png' },
      ],
      infoTiles: {
        category: 'UI/UX DESIGN',
        status: 'Completed',
        leadStack: 'Figma',
        keyHighlight: 'WEB + MOBILE DESIGN',
      },
      stats: [
        { value: '2', label: 'PLATFORMS', note: 'Web & Mobile' },
        { value: '4', label: 'CORE USER FLOWS', note: 'Assignments, exams, results, grading' },
        { value: '20+', label: 'DESIGNED SCREENS', note: 'Responsive web & mobile views' },
      ],
      keyFeatures: [
        {
          title: 'Assignment Management',
          description: 'Teachers post assignments, students complete and submit them online.',
        },
        {
          title: 'Online Exams',
          description: 'Teachers create and upload exam questions, students take exams directly on the platform.',
        },
        {
          title: 'Score Results',
          description: 'Students check exam, test, and assignment scores in one view.',
        },
        {
          title: 'Grading Tools',
          description: 'Teachers evaluate and score submissions from a dedicated screen.',
        },
      ],
      gallery: [
        {
          src: '/Assets/Project/amertarva(Homepage).PNG',
          alt: 'Amertarva Learning Platform — Dashboard Overview',
          caption: 'Dashboard Overview — Teacher & Student Home',
        },
        {
          src: '/Assets/Project/amertarva(login page).PNG',
          alt: 'Amertarva Learning Platform — Login Page',
          caption: 'Role-Based Login Screen',
        },
        {
          src: '/Assets/Project/amertarva(Kelola kelas).PNG',
          alt: 'Amertarva Learning Platform — Class Management',
          caption: 'Class Management & Google Sheets Sync',
        },
        {
          src: '/Assets/Project/amertarva(tugas).PNG',
          alt: 'Amertarva Learning Platform — Assignments',
          caption: 'Assignment Management Board',
        },
        {
          src: '/Assets/Project/amertarva(tugas 2).PNG',
          alt: 'Amertarva Learning Platform — Assignment Detail',
          caption: 'Assignment Detail & Submission View',
        },
        {
          src: '/Assets/Project/amertarva(penilaian).PNG',
          alt: 'Amertarva Learning Platform — Grading Panel',
          caption: 'Teacher Grading & Feedback Panel',
        },
        {
          src: '/Assets/Project/amertarva(meeting).PNG',
          alt: 'Amertarva Learning Platform — Meeting Schedule',
          caption: 'Meeting & Class Schedule Overview',
        },
        {
          src: '/Assets/Project/amertarva(meeting2).PNG',
          alt: 'Amertarva Learning Platform — Meeting Details',
          caption: 'Meeting Room & Session Details',
        },
        {
          src: '/Assets/Project/amertarva(Ai chatbot).PNG',
          alt: 'Amertarva Learning Platform — AI Chatbot',
          caption: 'Integrated AI Learning Assistant Chatbot',
        },
        {
          src: '/Assets/Project/amertarva(Ai setting).PNG',
          alt: 'Amertarva Learning Platform — AI Settings',
          caption: 'AI Companion Model & Preferences Settings',
        },
      ],
    },
    {
      id: '8',
      title: 'Meetly — Room Booking Website',
      category: 'WEB DESIGN & DEVELOPMENT',
      accentTone: 'orange',
      shortDescription:
        'A room booking experience taken from Figma to a live WordPress site, with detailed room pages, a redeem-code booking flow, and SEO-optimized landing pages for Google Ads.',
      detailSubtitle:
        'Designed in Figma and shipped live with WordPress and Elementor, a booking experience that takes visitors from browsing rooms to reserving with a redeem code.',
      fullDescription:
        'Phitagoras Global Duta: a room booking website taken from first sketch to live launch. The design in Figma follows how visitors choose a space: browse the available rooms, check capacity, explore the details of each room, then book, with a contact page for direct questions.\n\nThe booking flow ends with a redeem code or token that confirms the reservation. After approval, the designs were implemented as a live site with WordPress and Elementor, using Canva for visual assets. Landing pages were also optimized for SEO to support Google Ads performance.',
      image: '/Assets/Project/meetly-showcase.png',
      coverCaption: 'FIG. 01 — BOOKING WEBSITE OVERVIEW',
      galleryFit: 'contain' as const,
      link: '/project/8',
      status: 'completed' as const,
      workType: 'internship' as const,
      isLive: true,
      tools: [
        { name: 'Figma', icon: '/Assets/Icon/figma.png' },
        { name: 'WordPress', icon: '/Assets/Icon/wordpress.svg' },
        { name: 'Elementor', icon: '/Assets/Icon/elementor.svg' },
        { name: 'Canva', icon: '/Assets/Icon/canva.png' },
        { name: 'SEO', icon: '/Assets/Icon/seo.svg' },
      ],
      infoTiles: {
        category: 'WEB DESIGN & DEV',
        status: 'Shipped & Live',
        leadStack: 'Figma + WordPress',
        keyHighlight: 'END-TO-END BOOKING FLOW',
      },
      stats: [
        { value: '3', label: 'MONTHS DURATION' },
        { value: '7+', label: 'DESIGNED PAGES', note: 'Homepage, rooms, detail, about, contact & blog' },
        { value: '4+', label: 'SEO LANDING PAGES OPTIMIZED', note: 'Structured to support Google Ads' },
      ],
      keyFeatures: [
        {
          title: 'Room Listings',
          description: 'All available rooms with capacity per room.',
        },
        {
          title: 'Room Detail Pages',
          description: 'Full detail for every room.',
        },
        {
          title: 'Booking Flow with Redeem Code',
          description: 'Reservation from selection to token confirmation.',
        },
        {
          title: 'Contact Page',
          description: 'Direct line to the team.',
        },
        {
          title: 'SEO Landing Pages',
          description: 'Optimized to support Google Ads.',
        },
      ],
      gallery: [
        {
          src: '/Assets/Project/meetly(homepage).PNG',
          alt: 'Meetly Space — Homepage Overview',
          caption: 'Meetly Space Homepage — Hero & Workspace Overview',
        },
        {
          src: '/Assets/Project/meetly(service).PNG',
          alt: 'Meetly Space — Room Listings & Services',
          caption: 'Room Listings & Workspace Services Catalog',
        },
        {
          src: '/Assets/Project/meetly(detail_room).PNG',
          alt: 'Meetly Space — Room Detail Page',
          caption: 'Room Detail Page & Reservation Flow',
        },
        {
          src: '/Assets/Project/meetly(about page).PNG',
          alt: 'Meetly Space — About Page',
          caption: 'About Meetly Space — Brand Story & Values',
        },
        {
          src: '/Assets/Project/meetly(contact us).PNG',
          alt: 'Meetly Space — Contact Us Page',
          caption: 'Contact Page & Direct Inquiry Form',
        },
        {
          src: '/Assets/Project/meet(artikel).PNG',
          alt: 'Meetly Space — SEO Article Detail',
          caption: 'SEO Content & Blog Article Layout',
        },
        {
          src: '/Assets/Project/meet(artikel1).PNG',
          alt: 'Meetly Space — SEO Blog Listing',
          caption: 'SEO Blog Index & Google Ads Landing Content',
        },
      ],
    },
    {
      id: '4',
      title: 'Website Freelinkd',
      category: 'WEB DEVELOPMENT',
      accentTone: 'ink',
      shortDescription:
        'A full-featured freelancer marketplace connecting clients with vetted talent via portfolios, reviews, real-time chat, and secure payments.',
      fullDescription:
        'Freelinkd — A scalable freelancer marketplace platform engineered with Next.js, Tailwind CSS, TypeScript, and PostgreSQL. Designed to bridge skilled professionals with businesses across diverse industries through rich portfolio showcases, verified client reviews, integrated chatbot support, real-time messaging, and secure payment flows.\n\nFocused on crisp discovery patterns, modular component architecture, and responsive UX across desktop and mobile devices.',
      image: '/Assets/Project/freelinkd.project1.png',
      link: '/project/4',
      status: 'on-process' as const,
      workType: 'freelance' as const,
      tools: [
        { name: 'Next.js', icon: '/Assets/Icon/nextjs_icon_dark (1).png', lightWell: true },
        { name: 'Tailwind CSS', icon: '/Assets/Icon/tailwindcss.png' },
        { name: 'TypeScript', icon: '/Assets/Icon/typescript.png' },
        { name: 'PostgreSQL', icon: '/Assets/Icon/postgresql.png' },
      ],
      websiteLink: 'https://freelinkd.com/',
      stats: [
        { value: '20+', label: 'PAGES & FLOWS' },
        { value: '4', label: 'MONTHS DURATION' },
        { value: '100%', label: 'RESPONSIVE UI' },
      ],
      gallery: [
        { src: '/Assets/Project/freelinkd.project1.png', alt: 'Website Freelinkd Homepage', caption: 'Marketplace Homepage & Discovery' },
        { src: '/Assets/Project/freelinkd.project2.png', alt: 'Website Freelinkd About & Chatbot', caption: 'About & Interactive Chatbot' },
        { src: '/Assets/Project/freelinkd.project3.png', alt: 'Website Freelinkd Freelancer Portfolio', caption: 'Freelancer Portfolio Showcase' },
        { src: '/Assets/Project/freelinkd.project4.png', alt: 'Website Freelinkd Featured Sections', caption: 'Featured Categories & Talent' },
        { src: '/Assets/Project/freelinkd.project5.png', alt: 'Website Freelinkd E-Learning Landing', caption: 'E-Learning Landing Experience' },
      ],
    },
    {
      id: '5',
      title: 'HR & Payroll System — PT Adiwarna Pratama',
      category: 'FULL-STACK DEVELOPMENT',
      accentTone: 'cobalt',
      shortDescription:
        'Digital attendance platform integrated with an HR module that automates real-time employee payroll, slashing manual work by 80%.',
      fullDescription:
        'PT Adiwarna Pratama — Built a full-stack digital attendance and HR management system with Laravel, PHP, and MySQL. Automated complex payroll calculations aligned with company regulations, reducing manual HR processing time by 80% while achieving 100% calculation accuracy.\n\nAlso owned production deployment, database security hardening, and server configuration on cPanel, maintaining 99% uptime and reliable daily operations.',
      image: '/Assets/Project/adiwarna.project1.png',
      link: '/project/5',
      status: 'completed' as const,
      workType: 'internship' as const,
      tools: [
        { name: 'PHP', icon: '/Assets/Icon/php.png', lightWell: true },
        { name: 'Laravel', icon: '/Assets/Icon/laravel.png' },
        { name: 'cPanel', icon: '/Assets/Icon/cP_orange.png' },
        { name: 'MySQL', icon: '/Assets/Icon/mysql-icon-dark.png', lightWell: true },
      ],
      stats: [
        { value: '80%', label: 'MANUAL WORK REDUCED' },
        { value: '99%', label: 'SERVER UPTIME' },
        { value: '100%', label: 'PAYROLL ACCURACY' },
      ],
      gallery: [
        { src: '/Assets/Project/adiwarna.project1.png', alt: 'PT Adiwarna Pratama - Dashboard Overview', caption: 'Executive Dashboard Overview' },
        { src: '/Assets/Project/adiwarna.project2.png', alt: 'PT Adiwarna Pratama - Kelola Karyawan', caption: 'Employee Management Module' },
        { src: '/Assets/Project/adiwarna.project3.png', alt: 'PT Adiwarna Pratama - Laporan Absensi', caption: 'Automated Attendance Reporting' },
        { src: '/Assets/Project/adiwarna.project4.png', alt: 'PT Adiwarna Pratama - Periode Kerja', caption: 'Work Period Configuration' },
        { src: '/Assets/Project/adiwarna.project5.png', alt: 'PT Adiwarna Pratama - Jadwal Absensi Karyawan', caption: 'Employee Shift Scheduling' },
      ],
    },
    {
      id: '6',
      title: 'Corporate Web & CMS — PT Bolia Mitra Utama',
      category: 'WEB DEVELOPMENT',
      accentTone: 'orange',
      shortDescription:
        'Responsive corporate website paired with an intuitive CMS admin dashboard so non-technical teams can update products effortlessly.',
      fullDescription:
        'PT Bolia Mitra Utama — Designed in Figma and engineered a modern, fully responsive corporate website and custom admin CMS dashboard using Next.js, Tailwind CSS, and TypeScript. Empowered non-technical staff to manage product catalogs, categories, and site content independently without writing code.\n\nThe streamlined architecture cut content update turnaround by 70% and achieved 95+ Google PageSpeed performance scores across devices.',
      image: '/Assets/Project/bolia.project1.png',
      link: '/project/6',
      status: 'on-process' as const,
      workType: 'internship' as const,
      tools: [
        { name: 'Figma', icon: '/Assets/Icon/figma.png' },
        { name: 'Next.js', icon: '/Assets/Icon/nextjs_icon_dark (1).png', lightWell: true },
        { name: 'Tailwind CSS', icon: '/Assets/Icon/tailwindcss.png' },
        { name: 'TypeScript', icon: '/Assets/Icon/typescript.png' },
        { name: 'GitHub', icon: '/Assets/Icon/github.png', lightWell: true },
      ],
      stats: [
        { value: '70%', label: 'FASTER CONTENT UPDATES' },
        { value: '95+', label: 'PAGESPEED SCORE' },
        { value: '100%', label: 'RESPONSIVENESS' },
      ],
      gallery: [
        { src: '/Assets/Project/bolia.project1.png', alt: 'PT Bolia Mitra Utama Homepage', caption: 'Corporate Homepage Hero' },
        { src: '/Assets/Project/bolia.project2.png', alt: 'PT Bolia Mitra Utama Product Catalog', caption: 'Dynamic Product Catalog' },
        { src: '/Assets/Project/bolia.project3.png', alt: 'PT Bolia Mitra Utama Contact Info', caption: 'Contact & Distribution Info' },
        { src: '/Assets/Project/bolia.project4.png', alt: 'PT Bolia Mitra Utama Categories Section', caption: 'Structured Categories Grid' },
        { src: '/Assets/Project/bolia.project5.png', alt: 'PT Bolia Mitra Utama CTA Form', caption: 'Lead Inquiry CTA Form' },
      ],
    },
  ] as Project[],
};

export const filterProjects = (projects: Project[], filter: ProjectFilter): Project[] => {
  if (filter === 'all') return projects;
  return projects.filter((project) => project.workType === filter);
};

export const getProjectById = (id: string): Project | undefined => {
  return projectData.projects.find((project) => project.id === id);
};

export const getNextProject = (id: string): Project => {
  const idx = projectData.projects.findIndex((p) => p.id === id);
  const nextIdx = idx === -1 ? 0 : (idx + 1) % projectData.projects.length;
  return projectData.projects[nextIdx];
};

export const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 120 : -120,
    opacity: 0,
    scale: 0.98,
  }),
};

export const buttonVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.4 } },
};

export const detailVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export const toolsVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.3 },
  }),
};

export const useProjectLogic = () => ({
  projectData,
  filterProjects,
  getProjectById,
  getNextProject,
});

const logicProject = {
  projectData,
  filterProjects,
  getProjectById,
  getNextProject,
  sectionVariants,
  cardVariants,
  slideVariants,
  buttonVariants,
  detailVariants,
  toolsVariants,
  useProjectLogic,
};

export default logicProject;
