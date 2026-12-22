import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../app/providers/ThemeProvider';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="page-width header-inner">
        <NavLink className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">D</span>
          <span>Divyesh K<span className="brand-period">.</span></span>
        </NavLink>
        <nav aria-label="Primary navigation" className={menuOpen ? 'header-links is-open' : 'header-links'}>
          {links.map(({ label, to }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}
              className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>{label}</NavLink>
          ))}
          <a className="nav-link nav-resume" href="/Divyesh_K_Resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume <ArrowUpRight size={14} />
          </a>
        </nav>
        <div className="header-actions">
          <button className="icon-control" type="button" onClick={toggleTheme}
            aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
            {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-control menu-control" type="button" onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
