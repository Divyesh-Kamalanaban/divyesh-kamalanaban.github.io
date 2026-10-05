import projectsData from './content/projects.json';

export interface ProjectTag {
  text: string;
  bg: string;
  color: string;
}

export interface Project {
  id?: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  year?: string;
  status?: string;
  technologies: string[];
  category?: 'embedded' | 'ml' | 'systems' | 'tooling' | 'full-stack';
  featured?: boolean;
  image?: string;
  bannerType?: 'sleeqc' | 'gridifix' | 'sea-quenced' | 'tortovoice' | 'zeeksight' | 'more-projects';
  keyStat?: string;
  tags?: ProjectTag[];
  repositoryUrl?: string;
  demoUrl?: string;
  mission?: string;
  problem?: string;
  approach?: string;
  architecture?: string[];
  implementation?: string[];
  results?: string[];
  lessons?: string[];
}

export const projects: Project[] = projectsData as Project[];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export default projects;
