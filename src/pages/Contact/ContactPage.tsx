import React from 'react';
import { Link } from 'react-router-dom';
import ProjectsCornerBlobs from '../../components/portfolio/Projects/ProjectsCornerBlobs';
import ContactSection from '../../components/portfolio/Contact/ContactSection';

export const ContactPage: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen bg-white text-[#141416] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 flex flex-col justify-start overflow-hidden font-google-sans select-none">
      {/* 4 Animated Abstract Corner Blobs */}
      <ProjectsCornerBlobs />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Back Link to Home */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#325dfd] hover:text-[#1842d8] font-bold text-sm tracking-wide transition-colors group no-underline"
          >
            <span className="w-8 h-8 rounded-full bg-[#f0f4ff] group-hover:bg-[#e0ebff] flex items-center justify-center transition-colors">
              <svg
                className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.4}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
            </span>
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Contact Section Component */}
        <ContactSection />
      </div>
    </div>
  );
};

export default ContactPage;
