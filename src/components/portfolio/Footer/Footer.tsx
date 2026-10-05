import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer
      className="py-12 pb-28 md:pb-12 bg-[var(--md-sys-color-surface)] border-t border-[var(--md-sys-color-outline-variant)]/30 text-[var(--md-sys-color-on-surface-variant)]"
      aria-label="Site Footer"
    >
      <div className="m3-grid-container flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="typescale-title-medium font-bold text-[var(--md-sys-color-on-surface)]">
              DIVYESH K
            </span>
          </div>
          <p className="typescale-body-medium text-[var(--md-sys-color-on-surface-variant)]">
            AI Engineer · Developer · Researcher
          </p>
          <p className="typescale-body-small text-[var(--md-sys-color-outline)] mt-1">
            Engineered with Google Material Design 3 · React · TypeScript
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 typescale-label-large">
          <a
            href="https://github.com/Divyesh-Kamalanaban"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-primary)] no-underline transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/divyesh-kamalanaban/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-primary)] no-underline transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:divyeshtalkswork@gmail.com"
            className="text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-primary)] no-underline transition-colors duration-200"
          >
            Email
          </a>
          <a
            href="/Divyesh_K_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--md-sys-color-on-surface-variant)] hover:text-[var(--md-sys-color-primary)] no-underline transition-colors duration-200"
          >
            Résumé PDF
          </a>
        </div>

        <div className="typescale-body-small text-[var(--md-sys-color-outline)]">
          © 2026 Divyesh K
        </div>
      </div>
    </footer>
  );
};

export default Footer;
