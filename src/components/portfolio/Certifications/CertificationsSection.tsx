import React from 'react';
import CertificationsBlobsVisual from './CertificationsBlobsVisual';
import { CERTIFICATIONS_DATA } from '../../../data/certificationsData';
import CertificationBrandIcon from './CertificationBrandIcons';

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative w-full min-h-screen bg-white text-[#141416] py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-12 flex flex-col justify-center overflow-hidden font-google-sans"
      aria-label="Certifications and Courses"
    >
      {/* 4 Corner Blobs + Floating Spring Green Orb */}
      <CertificationsBlobsVisual />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            {/* Main Section Heading */}
            <h2 className="text-4xl sm:text-5xl md:text-[54px] lg:text-[60px] font-extrabold text-[#111827] tracking-tight leading-tight mb-2.5 font-google-sans">
              Certifications
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#5f6368] leading-relaxed max-w-xl font-normal font-google-sans">
              Courses and certifications that have helped me build{' '}
              <br className="hidden sm:inline" />
              core skills and stay current with new technologies.
            </p>
          </div>

          {/* CTA Button: View all certifications */}
          <div className="shrink-0 pb-1">
            <a
              href="https://www.linkedin.com/in/divyeshkamalanaban/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#e0e9fa] hover:bg-[#d4e1f7] text-[#1c2e63] font-medium text-sm sm:text-[15px] transition-all duration-200 shadow-xs hover:shadow-sm hover:scale-[1.02] active:scale-[0.98] select-none no-underline"
            >
              <span>View all certifications</span>
              <span className="text-lg leading-none" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* 12 Cards Grid: 4 columns x 3 rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {CERTIFICATIONS_DATA.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-4 bg-[#ece7f0] hover:bg-[#e2dce8] rounded-[20px] sm:rounded-[22px] p-4 sm:p-5 border-0 shadow-none hover:shadow-[0_8px_20px_rgba(0,0,0,0.05)] hover:-translate-y-0.5 transition-all duration-300 no-underline cursor-pointer select-none"
              aria-label={`View ${item.title} certification credential`}
            >
              {/* Brand Logo Squircle Container */}
              <div
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-[16px] sm:rounded-[18px] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: item.iconBg }}
              >
                <CertificationBrandIcon type={item.iconType} />
              </div>

              {/* Card Text Content */}
              <div className="flex-1 min-w-0">
                {/* Title + Diagonal Arrow */}
                <div className="flex items-start justify-between gap-1.5">
                  <h3 className="text-[14px] sm:text-[14.5px] font-bold text-[#111827] tracking-tight group-hover:text-black leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <svg
                    className="w-4 h-4 text-[#71767c] group-hover:text-[#111827] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 shrink-0 ml-1 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M17 7H7M17 7V17"
                    />
                  </svg>
                </div>

                {/* Issuer */}
                <p className="text-xs sm:text-[13px] text-[#5f6368] font-medium mt-1 truncate">
                  {item.issuer}
                </p>

                {/* Date */}
                <p className="text-xs text-[#80868b] mt-1">
                  {item.date}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;

