import React from 'react';
import { Project } from '../../../data/projects';
import FeaturedProjectCard from '../ProjectCard/FeaturedProjectCard';
import ProjectCard from '../ProjectCard/ProjectCard';
import Button from '../../material/Button';

export interface ProjectGridProps {
  projects: Project[];
  isHomeView?: boolean;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, isHomeView = false }) => {
  const featured = projects.find((p) => p.featured) || projects[0];
  const others = isHomeView
    ? projects.filter((p) => p.slug !== featured.slug).slice(0, 4)
    : projects.filter((p) => p.slug !== featured.slug);

  return (
    <div className="flex flex-col gap-8">
      {featured && <FeaturedProjectCard project={featured} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {isHomeView && (
        <div className="flex justify-center pt-6">
          <Button
            variant="filled-tonal"
            size="lg"
            to="/work"
            trailingIcon="arrow_forward"
            ariaLabel="View all projects in work directory"
          >
            Explore all {projects.length} systems & projects
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProjectGrid;
