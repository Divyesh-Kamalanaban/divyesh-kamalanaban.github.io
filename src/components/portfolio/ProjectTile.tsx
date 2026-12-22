import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/projects';

interface ProjectTileProps { project: Project; index?: number }

export function ProjectTile({ project, index }: ProjectTileProps) {
  return (
    <Link className="project-tile" to={`/work/${project.slug}`}>
      <div className="project-tile-top">
        <span className="project-index">{String((index ?? 0) + 1).padStart(2, '0')}</span>
        <ArrowUpRight size={19} aria-hidden="true" />
      </div>
      <div className="project-tile-art">
        {project.image ? <img src={project.image} alt="" loading="lazy" /> : <span aria-hidden="true">{project.title.slice(0, 2).toUpperCase()}</span>}
      </div>
      <div className="project-tile-body">
        <span className="eyebrow">{project.category?.replace('-', ' ') || 'Engineering'}</span>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <div className="tag-list">{project.technologies.slice(0, 3).map((item) => <span key={item} className="tag">{item}</span>)}</div>
      </div>
    </Link>
  );
}
