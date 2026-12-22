import { useState } from 'react';
import { projects } from '../../data/projects';
import { ProjectTile } from '../../components/portfolio/ProjectTile';

const categories = [
  { value: 'all', label: 'All projects' },
  { value: 'ml', label: 'Machine learning' },
  { value: 'embedded', label: 'Embedded' },
  { value: 'systems', label: 'Systems' },
  { value: 'tooling', label: 'Developer tools' },
  { value: 'full-stack', label: 'Web & apps' },
];

export default function WorkListPage() {
  const [category, setCategory] = useState('all');
  const visibleProjects = category === 'all' ? projects : projects.filter((project) => project.category === category);

  return (
    <div className="page-width page-content">
      <span className="eyebrow">Portfolio / Work</span>
      <h1 className="page-title">Selected work<span className="accent">.</span></h1>
      <p className="page-lede">A collection of engineering projects, experiments, and software I've built.</p>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((item) => <button type="button" key={item.value}
          className={category === item.value ? 'filter is-selected' : 'filter'}
          aria-pressed={category === item.value} onClick={() => setCategory(item.value)}>{item.label}</button>)}
      </div>
      <p className="result-count">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
      {visibleProjects.length ? <div className="project-grid">
        {visibleProjects.map((project, index) => <ProjectTile key={project.slug} project={project} index={index} />)}
      </div> : <div className="empty-state"><p>No projects in this category yet.</p>
        <button type="button" className="button button-secondary" onClick={() => setCategory('all')}>Show all projects</button>
      </div>}
    </div>
  );
}
