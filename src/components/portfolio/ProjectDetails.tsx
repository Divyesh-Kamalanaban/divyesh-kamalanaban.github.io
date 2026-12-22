import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';

interface ProjectDetailsProps { project: Project }

function DetailSection({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <section className="detail-section"><h2>{title}</h2><ul>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul></section>
  );
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <div className="detail-layout">
      <div className="detail-main">
        {project.mission && <section className="detail-section"><h2>Goal</h2><p>{project.mission}</p></section>}
        {project.problem && <section className="detail-section"><h2>Problem</h2><p>{project.problem}</p></section>}
        {project.approach && <section className="detail-section"><h2>Approach</h2><p>{project.approach}</p></section>}
        <DetailSection title="How it works" items={project.architecture} />
        <DetailSection title="Implementation" items={project.implementation} />
        <DetailSection title="Results" items={project.results} />
        <DetailSection title="Lessons learned" items={project.lessons} />
      </div>
      <aside className="detail-side">
        <span className="eyebrow">Project details</span>
        <dl>{project.year && <><dt>Year</dt><dd>{project.year}</dd></>}
          {project.status && <><dt>Status</dt><dd>{project.status}</dd></>}
          {project.category && <><dt>Category</dt><dd>{project.category.replace('-', ' ')}</dd></>}</dl>
        <h3>Built with</h3><div className="tag-list">{project.technologies.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        {project.repositoryUrl && <a className="text-link" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">View source <ArrowUpRight size={16} /></a>}
        {project.demoUrl && <a className="text-link" href={project.demoUrl} target="_blank" rel="noopener noreferrer">View demo <ArrowUpRight size={16} /></a>}
      </aside>
    </div>
  );
}
