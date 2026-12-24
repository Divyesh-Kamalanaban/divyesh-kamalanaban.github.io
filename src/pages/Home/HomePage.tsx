import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { experiences } from '../../data/experience';
import { OPEN_SOURCE_CONTRIBUTIONS } from '../../data/openSource';
import { CERTIFICATIONS_DATA } from '../../data/certificationsData';
import { ProjectTile } from '../../components/portfolio/ProjectTile';
import { SectionHeading } from '../../components/portfolio/SectionHeading';
import { OrganizationLogo } from '../../components/portfolio/OrganizationLogo';
import { CopyEmail } from '../../components/portfolio/CopyEmail';
import about from '../../data/content/about.json';

function Introduction() {
  return (
    <section className="intro-section page-width" aria-labelledby="intro-title">
      <div className="intro-copy">
        <h1 id="intro-title">Hi, I'm Divyesh.</h1>
        <p>I work with AI and build software, developer tools, and open-source projects.</p>
        <div className="button-row">
          <Link className="button button-primary" to="/work">Explore my work <ArrowRight size={17} /></Link>
          <CopyEmail secondary />
        </div>
      </div>
      <img className="profile-photo" src="/assets/profile.png" alt="Divyesh Kamalanaban" />
    </section>
  );
}

function FeaturedWork() {
  return (
    <section id="work" className="content-section page-width">
      <SectionHeading title="Projects"
        action={<Link className="text-link" to="/work">All projects <ArrowUpRight size={16} /></Link>} />
      <div className="project-grid">
        {projects.slice(0, 6).map((project) => <ProjectTile key={project.slug} project={project} />)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="content-section page-width">
      <SectionHeading title="Experience" />
      <div className="timeline">
        {experiences.map((job) => (
          <article className="timeline-item" key={job.id}>
            <OrganizationLogo organization={job.id} className="experience-logo" />
            <div>
              <h3>{job.role}</h3>
              <p className="timeline-company">{job.organization}</p>
              <p className="timeline-date">{[job.period, job.location].filter(Boolean).join(' · ')}</p>
              <p>{job.description}</p>
            </div>
            {job.link && <a className="timeline-link" href={job.link} target="_blank" rel="noopener noreferrer"
              aria-label={`Visit ${job.organization}`}><ArrowUpRight size={18} /></a>}
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="content-section page-width">
      <SectionHeading title="About me" />
      <div className="about-layout">
        <div className="about-main">{about.narrative.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <div className="about-side">
          <h3>What I'm working on</h3>
          <ul>{about.currentFocus.map((focus) => <li key={focus}>{focus}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section id="opensource" className="content-section page-width">
      <SectionHeading title="Open source" />
      <div className="list-grid">
        {OPEN_SOURCE_CONTRIBUTIONS.map((item) => (
          <a className="resource-card" key={item.id} href={item.repoUrl} target="_blank" rel="noopener noreferrer">
            <div className="resource-title"><h3>{item.repo.split('/').pop()}</h3><ArrowUpRight size={17} /></div>
            <p>{item.description}</p>
            <small className="resource-language">{item.language}</small>
          </a>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="content-section page-width">
      <SectionHeading title="Certifications" />
      <div className="credential-list">
        {CERTIFICATIONS_DATA.map((item) => (
          <a key={item.id} href={item.url} className="credential" target="_blank" rel="noopener noreferrer">
            <OrganizationLogo organization={item.iconType} className="credential-logo" />
            <span className="credential-name"><strong>{item.title}</strong><small>{item.issuer} · {item.date}</small></span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-band">
      <div className="page-width contact-band-inner">
        <div><h2>Get in touch</h2><p>I'm happy to talk about projects, research, and job opportunities.</p></div>
        <CopyEmail showAddress />
      </div>
    </section>
  );
}

export default function HomePage() {
  return <><Introduction /><FeaturedWork /><Experience /><About /><OpenSource /><Certifications /><Contact /></>;
}
