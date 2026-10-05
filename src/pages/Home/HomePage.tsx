import React from 'react';
import Hero from '../../components/portfolio/Hero/Hero';
import ProjectsSection from '../../components/portfolio/Projects/ProjectsSection';
import AboutSection from '../../components/portfolio/About/AboutSection';
import ExperienceSection from '../../components/portfolio/Experience/ExperienceSection';
import OpenSourceSection from '../../components/portfolio/OpenSource/OpenSourceSection';
import CertificationsSection from '../../components/portfolio/Certifications/CertificationsSection';
import ContactSection from '../../components/portfolio/Contact/ContactSection';
import SlantedMarquee from '../../components/portfolio/common/SlantedMarquee';

import heroContent from '../../data/content/hero.json';

export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col overflow-x-clip">
      {/* 1. Hero Introduction */}
      <Hero />

      {/* Signature Slanted Marquee: Material 3 Expressive Transition Divider */}
      <SlantedMarquee
        items={heroContent.marqueeItems}
        angle={-1.4}
        speed={28}
        variant="dark-indigo"
      />

      {/* 2. Featured Projects */}
      <ProjectsSection />

      {/* 3. About Material 3 Expressive */}
      <AboutSection />

      {/* 4. Professional Experience (Interactive Roulette Wheel) */}
      <ExperienceSection />

      {/* 6. Top Open Source Contributions */}
      <OpenSourceSection />

      {/* 7. Certifications */}
      <CertificationsSection />

      {/* 8. Contact & Collaboration */}
      <ContactSection />
    </div>
  );
};

export default HomePage;
