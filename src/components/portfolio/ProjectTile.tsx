import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/projects';

export function ProjectTile({ project }: { project: Project }) {
  return (
    <Link className="project-tile" to={`/work/${project.slug}`}>
      {project.image && <div className="project-tile-art">
        <img src={project.image} alt="" loading="lazy" />
      </div>}
      <div className="project-tile-body">
        <div className="project-title-row"><h3>{project.title}</h3><ArrowUpRight size={18} aria-hidden="true" /></div>
        <p>{project.shortDescription}</p>
        <small className="project-tools">{project.technologies.slice(0, 3).join(', ')}</small>
      </div>
    </Link>
  );
}
