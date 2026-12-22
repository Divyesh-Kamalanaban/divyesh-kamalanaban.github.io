import { ArrowRight, ArrowUpRight, Github, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { experiences } from '../../data/experience';
import { OPEN_SOURCE_CONTRIBUTIONS } from '../../data/openSource';
import { CERTIFICATIONS_DATA } from '../../data/certificationsData';
import { ProjectTile } from '../../components/portfolio/ProjectTile';
import { SectionHeading } from '../../components/portfolio/SectionHeading';
import hero from '../../data/content/hero.json';
import about from '../../data/content/about.json';
import contact from '../../data/content/contact.json';

function Introduction() {
  return (
    <section className="intro-section page-width" aria-labelledby="intro-title">
      <div className="intro-copy">
        <span className="eyebrow"><span className="availability-dot" /> AI engineer · Software developer</span>
        <h1 id="intro-title">Engineering ideas <span>into useful software.</span></h1>
        <p>{hero.tagline}. I build machine learning systems, developer tools, and software that work beyond the demo.</p>
        <div className="button-row">
          <Link className="button button-primary" to="/work">Explore my work <ArrowRight size={17} /></Link>
          <a className="button button-secondary" href={`mailto:${contact.email}`}>Get in touch <ArrowUpRight size={17} /></a>
        </div>
        <div className="intro-note"><span className="note-line" /> AI and systems engineering · Based in India</div>
      </div>
      <div className="intro-aside">
        <div className="profile-frame"><img src="/assets/profile.png" alt="Divyesh Kamalanaban" /></div>
        <div className="aside-label"><span>01 / INTRODUCTION</span><span>BUILD · LEARN · SHIP</span></div>
      </div>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section id="work" className="content-section page-width">
      <SectionHeading eyebrow="01 / Selected work" title="Things I've built"
        description="A selection of practical engineering projects across AI, embedded systems, and software."
        action={<Link className="text-link" to="/work">All projects <ArrowUpRight size={16} /></Link>} />
      <div className="project-grid">
        {projects.slice(0, 6).map((project, index) => <ProjectTile key={project.slug} project={project} index={index} />)}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="content-section page-width">
      <SectionHeading eyebrow="02 / Experience" title="Where I've worked" description="Building and researching software in real engineering environments." />
      <div className="timeline">
        {experiences.map((job) => (
          <article className="timeline-item" key={job.id}>
            <div className="timeline-date">{job.period}</div>
            <div><h3>{job.role}</h3><p className="timeline-company">{job.organization} · {job.location}</p>
              <p>{job.description}</p></div>
            {job.link && <a className="timeline-link" href={job.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${job.organization}`}><ArrowUpRight size={18} /></a>}
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="content-section page-width">
      <SectionHeading eyebrow="03 / About" title="Curious about the details" />
      <div className="about-layout">
        <div className="about-main">{about.narrative.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <a className="text-link" href="/Divyesh_K_Resume.pdf" target="_blank" rel="noopener noreferrer">Read my resume <ArrowUpRight size={16} /></a>
        </div>
        <div className="about-side"><span className="eyebrow">Currently exploring</span>
          <ul>{about.currentFocus.slice(0, 4).map((focus) => <li key={focus}>{focus}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section id="opensource" className="content-section page-width">
      <SectionHeading eyebrow="04 / Open source" title="Working in the open" description="Libraries, tools, datasets, and contributions." />
      <div className="list-grid">
        {OPEN_SOURCE_CONTRIBUTIONS.slice(0, 6).map((item) => (
          <a className="resource-card" key={item.id} href={item.repoUrl} target="_blank" rel="noopener noreferrer">
            <div className="resource-top"><Github size={18} /><ArrowUpRight size={16} /></div>
            <h3>{item.repo.split('/').pop()}</h3><p>{item.description}</p>
            <span className="eyebrow">{item.language}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="content-section page-width">
      <SectionHeading eyebrow="05 / Learning" title="Courses & credentials" />
      <div className="credential-list">{CERTIFICATIONS_DATA.slice(0, 8).map((item) => (
        <a key={item.id} href={item.url} className="credential" target="_blank" rel="noopener noreferrer">
          <span><strong>{item.title}</strong><small>{item.issuer} · {item.date}</small></span>
          <ArrowUpRight size={17} />
        </a>
      ))}</div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-band">
      <div className="page-width contact-band-inner">
        <div><span className="eyebrow">06 / Contact</span><h2>Have something in mind?</h2>
          <p>I'm happy to talk about projects, research, and engineering opportunities.</p></div>
        <a className="button button-primary" href={`mailto:${contact.email}`}>Start a conversation <Mail size={17} /></a>
      </div>
    </section>
  );
}

export default function HomePage() {
  return <><Introduction /><FeaturedWork /><Experience /><About /><OpenSource /><Certifications /><Contact /></>;
}
