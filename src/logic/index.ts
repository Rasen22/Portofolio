// Logic index - Export active logic modules cleanly

export { navLinks, useNavbarLogic } from './Logic_navbar';
export { heroData, itemVariants, photoVariants, useHeroLogic } from './Logic_hero';
export { aboutData, useAboutLogic } from './Logic_about';
export { aboutMeData } from './Logic_aboutMe';
export { skillData } from './Logic_skill';
export type { SkillItem, SkillCategory } from './Logic_skill';
export { projectData, filterProjects, getProjectById, getNextProject, useProjectLogic } from './Logic_project';
export type { Project, ProjectFilter, ProjectTool, ProjectStat, ProjectGalleryImage } from './Logic_project';
export { contactData } from './Logic_contact';
export { timelineData, useExperienceLogic } from './Logic_experience';
export type { EnrichedMilestone } from './Logic_experience';
export { socialLinks, footerNavLinks, footerData, useFooterLogic } from './Logic_footer';
export { CONTACT_INFO, contactPageData, useContactForm } from './Logic_contactPage';
