import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon';
import IconButton from './IconButton';

export interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location.pathname]);

  if (!isOpen) return null;

  const destinations = [
    { label: 'Home', to: '/', icon: 'home' },
    { label: 'Selected Work', to: '/work', icon: 'folder' },
    { label: 'About', to: '/#about', icon: 'person', hash: 'about' },
    { label: 'Experience', to: '/#experience', icon: 'work_history', hash: 'experience' },
    { label: 'Contact', to: '/#contact', icon: 'mail', hash: 'contact' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black/40 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-80 max-w-[85vw] h-full bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)] flex flex-col p-4 shadow-[var(--md-sys-elevation-level-3)] rounded-r-3xl z-10 animate-fade-in-up">
        <div className="flex items-center justify-between pb-4 mb-2 border-b border-[var(--md-sys-color-outline-variant)]/30">
          <div>
            <h2 className="typescale-title-medium font-bold text-[var(--md-sys-color-on-surface)]">
              DIVYESH K
            </h2>
            <p className="typescale-body-small text-[var(--md-sys-color-on-surface-variant)]">
              AI Engineer & Developer
            </p>
          </div>
          <IconButton icon="close" ariaLabel="Close navigation drawer" onClick={onClose} />
        </div>

        <nav className="flex flex-col gap-1 flex-1 py-2" aria-label="Drawer Navigation">
          {destinations.map((dest) => {
            const isActive =
              dest.to === '/work' && location.pathname.startsWith('/work');

            return (
              <a
                key={dest.to}
                href={dest.to}
                onClick={(e) => {
                  onClose();
                  if (dest.hash && location.pathname === '/') {
                    e.preventDefault();
                    document.getElementById(dest.hash)?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-full typescale-label-large font-medium
                  no-underline transition-colors duration-200 m3-state-layer cursor-pointer
                  ${
                    isActive
                      ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] font-semibold'
                      : 'text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-on-surface)] hover:bg-[var(--md-sys-color-on-surface)]/8'
                  }
                `.trim()}
              >
                <Icon name={dest.icon} size={22} />
                <span>{dest.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[var(--md-sys-color-outline-variant)]/30 flex flex-col gap-2">
          <a
            href="/Divyesh_K_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-2.5 rounded-full typescale-label-large text-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary)]/8 no-underline"
          >
            <Icon name="description" size={20} />
            <span>Download Résumé PDF</span>
          </a>
          <span className="typescale-body-small text-[var(--md-sys-color-on-surface-variant)] px-4">
            Google Material 3 · v1.0
          </span>
        </div>
      </div>
    </div>
  );
};

export default NavigationDrawer;
