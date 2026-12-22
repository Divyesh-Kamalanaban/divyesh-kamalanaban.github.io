import { ArrowUpRight } from 'lucide-react';
import contact from '../../data/content/contact.json';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <div><strong>Divyesh K.</strong><p>AI engineering, software, and systems.</p></div>
        <div className="footer-links">
          <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a>
          <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
          <a href={`mailto:${contact.email}`}>Email <ArrowUpRight size={13} /></a>
        </div>
        <small>© {new Date().getFullYear()} Divyesh K.</small>
      </div>
    </footer>
  );
}
