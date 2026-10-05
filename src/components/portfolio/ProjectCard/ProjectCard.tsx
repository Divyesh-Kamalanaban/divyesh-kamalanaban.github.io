import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Project } from '../../../data/projects';
import Card from '../../material/Card';
import Icon from '../../material/Icon';

export interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const navigate = useNavigate();

  return (
    <Card
      variant="filled"
      interactive
      onClick={() => navigate(`/work/${project.slug}`)}
      className="p-6 flex flex-col justify-between h-full group"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="typescale-label-small font-semibold tracking-wider text-[var(--md-sys-color-primary)] uppercase">
            {project.category || 'Engineering'}
          </span>
          {project.keyStat && (
            <span className="typescale-label-small px-2 py-0.5 rounded-full bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface-variant)] font-mono text-[11px]">
              {project.keyStat}
            </span>
          )}
        </div>

        <h4 className="typescale-headline-small text-xl font-bold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors duration-200 mb-2">
          {project.title}
        </h4>

        <p className="typescale-body-medium text-[var(--md-sys-color-on-surface-variant)] line-clamp-3 mb-6">
          {project.shortDescription}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-4" onClick={(e) => e.stopPropagation()}>
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2 py-0.5 rounded bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)] font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-3 border-t border-[var(--md-sys-color-outline-variant)]/20 flex items-center justify-between text-[var(--md-sys-color-primary)]">
          <span className="typescale-label-medium font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform duration-200">
            View Details <Icon name="arrow_forward" size={16} />
          </span>

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-on-surface)]/8"
                aria-label={`${project.title} repository`}
              >
                <Icon name="code" size={18} />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 rounded-full text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-on-surface)]/8"
                aria-label={`${project.title} live demo`}
              >
                <Icon name="open_in_new" size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
