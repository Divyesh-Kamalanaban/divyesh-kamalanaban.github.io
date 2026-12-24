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
      <h1 className="page-title">Projects</h1>
      <p className="page-lede">Software, AI projects, and experiments I've worked on.</p>
      <div className="project-filter">
        <label htmlFor="project-category">Category</label>
        <select id="project-category" value={category} onChange={(event) => setCategory(event.target.value)}>
          {categories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
      </div>
      <p className="result-count">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
      {visibleProjects.length ? <div className="project-grid">
        {visibleProjects.map((project) => <ProjectTile key={project.slug} project={project} />)}
      </div> : <div className="empty-state"><p>No projects in this category yet.</p>
        <button type="button" className="button button-secondary" onClick={() => setCategory('all')}>Show all projects</button>
      </div>}
    </div>
  );
}
