import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import IconButton from './IconButton';
import Button from './Button';
import { useTheme } from '../../app/providers/ThemeProvider';

export interface TopAppBarProps {
  onOpenDrawer?: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ onOpenDrawer }) => {
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'WORK', to: '/work' },
    { label: 'ABOUT', to: '/#about', hash: 'about' },
    { label: 'EXPERIENCE', to: '/#experience', hash: 'experience' },
    { label: 'CONTACT', to: '/#contact', hash: 'contact' },
  ];

  const isHome = location.pathname === '/';

  return (
    <header
      className={`
        ${isHome ? 'fixed' : 'sticky'} top-0 z-40 w-full transition-all duration-300
        ${
          isHome && !scrolled
            ? '-translate-y-full opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100'
        }
        ${
          scrolled
            ? 'bg-[var(--md-sys-color-surface-container)] shadow-[var(--md-sys-elevation-level-2)]'
            : isHome
            ? 'bg-transparent shadow-none'
            : 'bg-[var(--md-sys-color-surface)] shadow-none border-b border-[var(--md-sys-color-outline-variant)]/20'
        }
      `.trim()}
    >
      <div className="m3-grid-container h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {onOpenDrawer && (
            <IconButton
              icon="menu"
              ariaLabel="Open navigation drawer"
              className="md:hidden"
              onClick={onOpenDrawer}
            />
          )}

          <Link
            to="/"
            className="flex items-center gap-2 group no-underline text-inherit"
            aria-label="Divyesh K Homepage"
          >
            <div className="w-9 h-9 rounded-full bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] flex items-center justify-center font-bold typescale-title-small transition-transform duration-200 group-hover:scale-105">
              D
            </div>
            <div className="flex flex-col">
              <span className="typescale-title-medium font-semibold tracking-wider text-[var(--md-sys-color-on-surface)]">
                DIVYESH K
              </span>
              <span className="typescale-label-small text-[var(--md-sys-color-on-surface-variant)] -mt-1 hidden sm:inline">
                AI ENGINEER
              </span>
            </div>
          </Link>
        </div>

        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive =
              (link.to === '/work' && location.pathname.startsWith('/work'));

            return (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => {
                  if (link.hash && location.pathname === '/') {
                    e.preventDefault();
                    document.getElementById(link.hash)?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`
                  relative px-4 py-2 rounded-full typescale-label-large font-medium
                  transition-all duration-200 no-underline m3-state-layer cursor-pointer
                  ${
                    isActive
                      ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] font-semibold'
                      : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-on-surface)]/8'
                  }
                `.trim()}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <IconButton
            icon={resolvedTheme === 'dark' ? 'light_mode' : 'dark_mode'}
            filledIcon={false}
            ariaLabel={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
            onClick={toggleTheme}
            className="hover:rotate-12 transition-transform duration-300"
          />

          <Button
            variant="filled-tonal"
            size="sm"
            icon="description"
            href="/Divyesh_K_Resume.pdf"
            target="_blank"
            className="hidden sm:inline-flex"
            ariaLabel="Download Resume PDF"
          >
            RESUME
          </Button>
        </div>
      </div>
    </header>
  );
};

export default TopAppBar;
