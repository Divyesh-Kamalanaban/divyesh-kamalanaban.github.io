import React from 'react';
import { Link } from 'react-router-dom';
import ProjectsCornerBlobs from './ProjectsCornerBlobs';
import {
  SleeQCBanner,
  GridifixBanner,
  SeaQuencedBanner,
  TortovoiceBanner,
  ZeekSightBanner,
  MoreProjectsBanner,
} from './ProjectBanners';

export interface ProjectTag {
  text: string;
  bg: string;
  color: string;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  title: string;
  description: string;
  tags: ProjectTag[];
  bannerType: 'sleeqc' | 'gridifix' | 'sea-quenced' | 'tortovoice' | 'zeeksight' | 'more-projects';
  linkTo: string;
}

import { projects } from '../../../data/projects';

export const FEATURED_PROJECTS: FeaturedProject[] = projects.slice(0, 5).map((p) => ({
  id: p.id || p.slug,
  slug: p.slug,
  title: p.title,
  description: p.shortDescription || p.description,
  tags: p.tags || [
    { text: p.category || 'System', bg: '#ede8f8', color: '#4a3e7b' },
  ],
  bannerType: (p.bannerType as FeaturedProject['bannerType']) || 'more-projects',
  linkTo: `/work/${p.slug}`,
}));


export const ProjectsSection: React.FC = () => {
  const renderBanner = (type: FeaturedProject['bannerType']) => {
    switch (type) {
      case 'sleeqc':
        return <SleeQCBanner />;
      case 'gridifix':
        return <GridifixBanner />;
      case 'sea-quenced':
        return <SeaQuencedBanner />;
      case 'tortovoice':
        return <TortovoiceBanner />;
      case 'zeeksight':
        return <ZeekSightBanner />;
      case 'more-projects':
        return <MoreProjectsBanner />;
      default:
        return null;
    }
  };

  return (
    <section
      id="work"
      className="relative w-full min-h-screen bg-white text-[#141416] py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-12 flex flex-col justify-center overflow-hidden"
      aria-label="Featured Projects"
    >
      {/* 4 Animated Abstract Corner Blobs */}
      <ProjectsCornerBlobs />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Header: User requested "Also featured projects should be in one line. Make it exactly like this." */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#141416] leading-tight whitespace-nowrap">
            Featured Projects
          </h2>
          <p className="text-base sm:text-lg text-[#55525c] mt-2.5 sm:mt-3 leading-relaxed max-w-2xl">
            A collection of projects across AI, systems, and full-stack built to solve real-world problems.
          </p>
        </div>

        {/* 6 Projects in a 3-column × 2-row grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {FEATURED_PROJECTS.map((item) => (
            <Link
              key={item.id}
              to={item.linkTo}
              className="group relative flex flex-col bg-[#ece7f0] hover:bg-[#e2dce8] rounded-[26px] sm:rounded-[28px] p-3 sm:p-3.5 border-0 shadow-none hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 no-underline cursor-pointer select-none"
              aria-label={`View ${item.title}`}
            >
              {/* Top Banner with Artwork */}
              <div className="w-full h-44 sm:h-48 md:h-52 rounded-[20px] overflow-hidden relative shadow-sm shrink-0">
                {renderBanner(item.bannerType)}
              </div>

              {/* Card Body */}
              <div className="px-2 pt-4 pb-2 sm:px-2.5 sm:pt-4 sm:pb-2 flex flex-col justify-between flex-1">
                <div>
                  {/* Title and Circular Arrow Button Row */}
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl sm:text-[22px] font-bold text-[#141416] tracking-tight group-hover:text-black transition-colors">
                      {item.title}
                    </h3>

                    {/* Circular Action Button */}
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#dfd8e7] group-hover:bg-[#d3c9de] flex items-center justify-center text-[#18161d] transition-all duration-200 shrink-0"
                      aria-hidden="true"
                    >
                      <svg
                        className="w-4 h-4 text-[#18161d] group-hover:translate-x-0.5 transition-transform duration-200"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.4}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-[14.5px] text-[#55525c] leading-relaxed mt-2 line-clamp-2 min-h-[42px]">
                    {item.description}
                  </p>
                </div>

                {/* Tag Chips Row */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-4 pt-1">
                  {item.tags.map((tag) => (
                    <span
                      key={tag.text}
                      className="px-3 py-1 rounded-full text-xs font-medium tracking-normal transition-colors"
                      style={{
                        backgroundColor: tag.bg,
                        color: tag.color,
                      }}
                    >
                      {tag.text}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Button for More Projects / Selected Work */}
        <div className="mt-12 sm:mt-14 flex items-center justify-center">
          <Link
            to="/work"
            className="inline-flex items-center gap-3.5 px-8 py-4 rounded-full bg-[#14151b] hover:bg-[#232530] text-white font-bold text-sm sm:text-base tracking-wide shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 transition-all duration-200 no-underline group select-none cursor-pointer"
            aria-label="Explore all selected work"
          >
            <span>Explore All Selected Work</span>
            <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
              <svg
                className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.4}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
