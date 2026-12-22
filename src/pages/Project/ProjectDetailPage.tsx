import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug, projects } from '../../data/projects';
import { ProjectDetails } from '../../components/portfolio/ProjectDetails';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <section className="page-width page-content empty-state" role="status">
      <h1>Project not found.</h1><p>That project isn't in the portfolio.</p>
      <Link className="button button-primary" to="/work"><ArrowLeft size={16} /> Back to work</Link>
    </section>;
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="page-width page-content project-detail">
      <Link className="text-link back-link" to="/work"><ArrowLeft size={16} /> All projects</Link>
      <span className="eyebrow">{project.category?.replace('-', ' ') || 'Project'} / {project.year}</span>
      <h1 className="page-title">{project.title}<span className="accent">.</span></h1>
      <p className="page-lede">{project.shortDescription}</p>
      <div className="detail-cover">{project.image ? <img src={project.image} alt="" /> : <span>{project.title}</span>}</div>
      <ProjectDetails project={project} />
      {next && <Link className="next-project" to={`/work/${next.slug}`}>
        <span><small>Next project</small><strong>{next.title}</strong></span><ArrowUpRight size={24} />
      </Link>}
    </article>
  );
}
