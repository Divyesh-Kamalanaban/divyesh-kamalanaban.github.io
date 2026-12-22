import { ArrowUpRight, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import contact from '../../data/content/contact.json';

const profiles = [
  { name: 'GitHub', url: contact.githubUrl, description: 'Code, projects, and contributions' },
  { name: 'LinkedIn', url: contact.linkedinUrl, description: 'Experience and professional updates' },
  { name: 'Hugging Face', url: contact.huggingfaceUrl, description: 'Models and experiments' },
  { name: 'Kaggle', url: contact.kaggleUrl, description: 'Datasets and notebooks' },
  { name: 'ORCID', url: contact.orcidUrl, description: 'Research profile' },
];

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      setCopied(false);
      window.location.href = `mailto:${contact.email}`;
    }
  }

  return (
    <div className="page-width page-content">
      <span className="eyebrow">Portfolio / Contact</span>
      <h1 className="page-title">Let's talk<span className="accent">.</span></h1>
      <p className="page-lede">{contact.subheading}</p>
      <div className="contact-layout">
        <section className="contact-panel"><div className="contact-panel-icon"><Mail size={23} /></div>
          <span className="eyebrow">Direct email</span><h2>{contact.email}</h2>
          <p>{contact.emailDescription}</p>
          <div className="button-row"><a className="button button-primary" href={`mailto:${contact.email}`}>Compose email <ArrowUpRight size={16} /></a>
            <button type="button" className="button button-secondary" onClick={copyEmail}><Copy size={16} /> {copied ? 'Copied' : 'Copy address'}</button>
          </div><p className="contact-location">{contact.locationDescription}</p>
        </section>
        <section className="contact-panel"><span className="eyebrow">Elsewhere</span><h2>Find me online</h2>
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
