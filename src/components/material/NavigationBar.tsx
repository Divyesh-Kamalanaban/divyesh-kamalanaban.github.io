import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';

export interface NavigationItem {
  label: string;
  to: string;
  icon: string;
  activeIcon?: string;
}

export const NavigationBar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const items: NavigationItem[] = [
    { label: 'Home', to: '/', icon: 'home', activeIcon: 'home' },
    { label: 'Work', to: '/work', icon: 'folder', activeIcon: 'folder' },
    { label: 'About', to: '/#about', icon: 'person', activeIcon: 'person' },
    { label: 'Contact', to: '/#contact', icon: 'mail', activeIcon: 'mail' },
  ];

  return (
    <nav
      className={`
        md:hidden fixed bottom-0 left-0 right-0 z-40 h-20 bg-[var(--md-sys-color-surface-container)] border-t border-[var(--md-sys-color-outline-variant)]/30 flex items-center justify-around px-2 pb-safe transition-all duration-300
        ${isHome && !scrolled ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'}
      `.trim()}
      aria-label="Mobile Navigation Bar"
    >
      {items.map((item) => {
        const isActive =
          item.to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.to);

        return (
          <a
            key={item.to}
            href={item.to}
            onClick={(e) => {
              if (item.to.includes('#') && location.pathname === '/') {
                e.preventDefault();
                const hash = item.to.split('#')[1];
                document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="flex flex-col items-center justify-center flex-1 py-1 no-underline group focus-visible:outline-none"
          >
            <div
              className={`
                w-14 h-8 rounded-full flex items-center justify-center transition-all duration-200
                ${
                  isActive
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                    : 'text-[var(--md-sys-color-on-surface-variant)] group-hover:bg-[var(--md-sys-color-on-surface)]/8'
                }
              `.trim()}
            >
              <Icon
                name={isActive && item.activeIcon ? item.activeIcon : item.icon}
                filled={isActive}
                size={22}
              />
            </div>
            <span
              className={`
                typescale-label-small mt-1 transition-colors duration-200
                ${
                  isActive
                    ? 'font-bold text-[var(--md-sys-color-on-surface)]'
                    : 'text-[var(--md-sys-color-on-surface-variant)]'
                }
              `.trim()}
            >
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
};

export default NavigationBar;
