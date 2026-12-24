import { ArrowUpRight } from 'lucide-react';
import { CopyEmail } from '../../components/portfolio/CopyEmail';
import contact from '../../data/content/contact.json';

const profiles = [
  { name: 'GitHub', url: contact.githubUrl, description: 'Code and projects' },
  { name: 'LinkedIn', url: contact.linkedinUrl, description: 'Work and experience' },
  { name: 'Hugging Face', url: contact.huggingfaceUrl, description: 'Models and experiments' },
  { name: 'Kaggle', url: contact.kaggleUrl, description: 'Datasets and notebooks' },
  { name: 'ORCID', url: contact.orcidUrl, description: 'Research profile' },
];

export default function ContactPage() {
  return (
    <div className="page-width page-content">
      <h1 className="page-title">Get in touch</h1>
      <p className="page-lede">{contact.subheading}</p>
      <div className="contact-layout">
        <section className="contact-panel">
          <h2>Email</h2>
          <p className="contact-email">{contact.email}</p>
          <CopyEmail />
          <p className="contact-location">{contact.locationDescription}</p>
        </section>
        <section className="contact-panel">
          <h2>Find me online</h2>
          <div className="contact-profiles">{profiles.map((profile) => (
            <a href={profile.url} target="_blank" rel="noopener noreferrer" key={profile.name}>
              <span><strong>{profile.name}</strong><small>{profile.description}</small></span><ArrowUpRight size={17} />
            </a>
          ))}</div>
        </section>
      </div>
    </div>
  );
}
