import React from 'react';
import HeroVisual from './HeroVisual';
import ActionCard from '../common/ActionCard';
import heroContent from '../../../data/content/hero.json';

interface NavCardItem {
  id: string;
  title: string;
  subtitle: string;
  to: string;
  hashId?: string;
  icon: React.ReactNode;
}

export const Hero: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent, hashId?: string) => {
    if (hashId) {
      const target = document.getElementById(hashId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const getCardIcon = (id: string, iconType?: string): React.ReactNode => {
    switch (id) {
      case 'about':
        return (
          <svg
            viewBox="0 0 28 28"
            className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 text-[#1e1e24] fill-current"
            aria-hidden="true"
          >
            <rect width="28" height="28" rx="8" />
            <circle cx="14" cy="9.5" r="4.2" fill="#f9f1f4" />
            <path
              d="M6.5 22.5c0-3.8 3.4-6.2 7.5-6.2s7.5 2.4 7.5 6.2"
              fill="#f9f1f4"
            />
          </svg>
        );
      case 'projects':
        return (
          <svg
            viewBox="0 0 28 28"
            fill="none"
            stroke="#1e1e24"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
            aria-hidden="true"
          >
            <path d="M4 7h6l2.5 3h11.5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" />
          </svg>
        );
      case 'experience':
        return (
          <svg
            viewBox="0 0 28 28"
            fill="#1e1e24"
            className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
            aria-hidden="true"
          >
            <rect x="5" y="3.5" width="18" height="21" rx="4" />
            <line
              x1="9"
              y1="8.5"
              x2="19"
              y2="8.5"
              stroke="#f9f1f4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="9"
              y1="13.5"
              x2="19"
              y2="13.5"
              stroke="#f9f1f4"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="9"
              y1="18.5"
              x2="15"
              y2="18.5"
              stroke="#f9f1f4"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'opensource':
        return (
          <svg
            viewBox="0 0 28 28"
            fill="#1e1e24"
            className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
            aria-hidden="true"
          >
            <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
          </svg>
        );
      case 'contact':
      default:
        return (
          <svg
            viewBox="0 0 28 28"
            fill="#1e1e24"
            className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
            aria-hidden="true"
          >
            <rect x="4" y="5.5" width="20" height="17" rx="4" />
            <path
              d="M5 7.5l9 7.5 9-7.5"
              fill="none"
              stroke="#f9f1f4"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
    }
  };

  const navCards: NavCardItem[] = heroContent.navigationCards.map((card) => ({
    id: card.id,
    title: card.title,
    subtitle: card.subtitle,
    to: card.to,
    hashId: card.hashId,
    icon: getCardIcon(card.id, card.iconType),
  }));

  return (
    <section
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#d1fb04] font-google-sans px-4 sm:px-6 py-12 md:py-16 select-none"
      aria-label="Hero Introduction"
    >
      {/* Visual Abstract Moving Blobs Background */}
      <HeroVisual />

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center">
        {/* Top Center Decorative Glyphs */}
        <div
          className="flex items-center justify-center gap-3.5 mb-5 sm:mb-6"
          aria-hidden="true"
        >
          {/* Glyph 1: Circle */}
          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#4e4c65] shadow-xs" />

          {/* Glyph 2: Tilted Pebble Oval */}
          <div className="w-5 h-6 sm:w-6 sm:h-7 rounded-[48%_52%_56%_44%/45%_55%_45%_55%] bg-[#4e4c65] rotate-[22deg] shadow-xs" />

          {/* Glyph 3: 12-lobed Scalloped Starburst Badge */}
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 sm:w-6 sm:h-6 text-[#4e4c65] fill-current shadow-xs"
            aria-hidden="true"
          >
            <path d="M12 1.5c.7 0 1.3.4 1.6 1.1l.6 1.3c.3.6.9 1 1.6 1.1h1.4c.8 0 1.5.7 1.5 1.5v1.4c0 .7.4 1.3 1.1 1.6l1.3.6c.7.3 1.1.9 1.1 1.6s-.4 1.3-1.1 1.6l-1.3.6c-.7.3-1.1.9-1.1 1.6v1.4c0 .8-.7 1.5-1.5 1.5h-1.4c-.7 0-1.3.4-1.6 1.1l-.6 1.3c-.3.7-.9 1.1-1.6 1.1s-1.3-.4-1.6-1.1l-.6-1.3c-.3-.7-.9-1.1-1.6-1.1H8.8c-.8 0-1.5-.7-1.5-1.5v-1.4c0-.7-.4-1.3-1.1-1.6l-1.3-.6c-.7-.3-1.1-.9-1.1-1.6s.4-1.3 1.1-1.6l1.3-.6c.7-.3 1.1-.9 1.1-1.6V8.5c0-.8.7-1.5 1.5-1.5h1.4c.7 0 1.3-.4 1.6-1.1l.6-1.3c.3-.7.9-1.1 1.6-1.1z" />
          </svg>
        </div>

        {/* Hero Headline */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[88px] font-bold text-[#030413] tracking-normal text-center leading-[0.98]">
          {heroContent.greeting}
        </h1>

        {/* Hero Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl text-[#2c2b35] text-center max-w-2xl mx-auto mt-5 sm:mt-6 font-normal leading-relaxed tracking-normal">
          {heroContent.tagline}
        </p>

        {/* 2-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 w-full max-w-[820px] mt-9 sm:mt-11">
          {navCards.map((card) => (
            <ActionCard
              key={card.id}
              to={card.to}
              onClick={(e) => scrollToSection(e, card.hashId)}
              title={card.title}
              subtitle={card.subtitle}
              icon={card.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
