import React, { useState } from 'react';
import AboutBlobsVisual from './AboutBlobsVisual';
import aboutContent from '../../../data/content/about.json';

export interface AboutCardItem {
  id: string;
  title: string;
  description: string;
}

export interface AboutSectionProps {
  isPage?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ isPage = false }) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const cards: AboutCardItem[] = aboutContent.cards || [];

  return (
    <section
      id="about"
      className="relative w-full min-h-screen flex items-center overflow-hidden bg-[#ffffff] font-google-sans select-none"
      aria-label="About Material 3 Expressive"
    >
      {/* Background Smooth Looping Dynamic Blobs Sculpture */}
      <AboutBlobsVisual />

      {/* Foreground Editorial & Cards Content */}
      <div className="relative z-10 w-full min-h-screen flex items-center">
        <div className="w-full lg:max-w-[560px] xl:max-w-[590px] py-12 sm:py-16 md:py-20 px-6 sm:px-10 md:px-14 lg:pl-20 lg:pr-4 flex flex-col justify-center">
          {/* Main Title */}
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[72px] font-bold text-[#0a0b12] leading-[1.02] tracking-normal mb-5 sm:mb-6">
            {aboutContent.title}
          </h2>

          {/* Intro Paragraphs */}
          <div className="flex flex-col gap-3.5 mb-7 sm:mb-9 text-sm sm:text-base md:text-[16.5px] text-[#1e1e24] leading-relaxed max-w-[520px] tracking-normal font-normal">
            {aboutContent.narrative?.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* 4 Stacked Interactive Cards */}
          <div className="flex flex-col gap-2.5 sm:gap-3 w-full max-w-[500px]">
            {cards.map((card) => {
              const isSelected = activeCard === card.id;

              return (
                <div
                  key={card.id}
                  onClick={() =>
                    setActiveCard(isSelected ? null : card.id)
                  }
                  className={`
                    p-4 sm:p-5 rounded-[22px] transition-all duration-200 cursor-pointer font-google-sans border-0
                    ${
                      isSelected
                        ? 'bg-[#ded8e7] -translate-y-0.5 shadow-none'
                        : 'bg-[#ece7f0] hover:bg-[#e2dce8] hover:-translate-y-0.5 shadow-none'
                    }
                  `.trim()}
                >
                  <h3 className="font-google-sans text-base sm:text-[18.5px] md:text-[19.5px] font-bold text-[#030413] leading-tight tracking-normal">
                    {card.title}
                  </h3>
                  <p className="font-google-sans text-sm sm:text-[14px] md:text-[14.5px] text-[#4d4852] mt-1.5 leading-snug tracking-normal">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
