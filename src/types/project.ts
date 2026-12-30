// Project Types

export interface ProjectTool {
  name: string;
  icon: string;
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

export interface ProjectData {
  title: string;
  titleAccent: string;
  loadMore: string;
  viewMoreDetail: string;
  viewMoreProjects: string;
  backButton: string;
  detailTitle: string;
  toolsTitle: string;
  projects: Project[];
}

export type ProjectFilter = 'all' | 'internship' | 'freelance';
