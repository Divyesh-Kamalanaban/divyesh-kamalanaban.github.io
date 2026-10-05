import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { projects, Project } from '../../data/projects';
import ProjectsCornerBlobs from '../../components/portfolio/Projects/ProjectsCornerBlobs';
import {
  SleeQCBanner,
  GridifixBanner,
  SeaQuencedBanner,
  TortovoiceBanner,
  ZeekSightBanner,
  MoreProjectsBanner,
} from '../../components/portfolio/Projects/ProjectBanners';

export const WorkListPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Systems' },
    { id: 'embedded', label: 'Embedded & Edge AI' },
    { id: 'ml', label: 'Machine Learning' },
    { id: 'systems', label: 'Systems & Security' },
    { id: 'full-stack', label: 'Full-Stack' },
    { id: 'tooling', label: 'Developer Tooling' },
  ];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const renderBanner = (slug: string) => {
    switch (slug) {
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
      default:
        return <MoreProjectsBanner />;
    }
  };

  const getTagStyle = (index: number) => {
    const palettes = [
      { bg: '#ede8f8', color: '#4a3e7b' },
      { bg: '#faeee3', color: '#7d4c22' },
      { bg: '#e5f3fc', color: '#1b5e88' },
      { bg: '#e4f7e9', color: '#1d6c34' },
      { bg: '#fef3c7', color: '#92400e' },
      { bg: '#f3e8ff', color: '#6b21a8' },
    ];
    return palettes[index % palettes.length];
  };

  return (
    <div className="relative w-full min-h-screen bg-white text-[#141416] py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-12 flex flex-col justify-start overflow-hidden font-google-sans select-none">
      {/* 4 Animated Abstract Corner Blobs (Same as Home Page Projects Section) */}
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

        {/* Section Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#141416] leading-tight">
            Selected Work
          </h1>
          <p className="text-base sm:text-lg text-[#55525c] mt-2.5 sm:mt-3 leading-relaxed max-w-3xl">
            A comprehensive catalog of production systems, research prototypes, and tools spanning machine learning, embedded edge intelligence, power networks, and full-stack software.
          </p>
        </div>

        {/* Category Filter Chips Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-5 border-b border-[#ece6f0]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#14151b] text-white shadow-xs'
                  : 'bg-[#f4f2f7] hover:bg-[#eae6f2] text-[#4d4a55]'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <span className="ml-auto text-xs font-semibold text-[#716e7a] hidden sm:inline-block">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'system' : 'systems'}
          </span>
        </div>

        {/* Projects Grid: Exactly in same design as Home Page Projects Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((item) => (
            <Link
              key={item.slug}
              to={`/work/${item.slug}`}
              className="group relative flex flex-col bg-[#ece7f0] hover:bg-[#e2dce8] rounded-[26px] sm:rounded-[28px] p-3 sm:p-3.5 border-0 shadow-none hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 no-underline cursor-pointer select-none"
              aria-label={`View ${item.title}`}
            >
              {/* Top Banner Artwork */}
              <div className="w-full h-44 sm:h-48 md:h-52 rounded-[20px] overflow-hidden relative shadow-sm shrink-0">
                {renderBanner(item.slug)}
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
                    {item.shortDescription || item.description}
                  </p>
                </div>

                {/* Tag Chips Row */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-4 pt-1">
                  {item.technologies.slice(0, 4).map((tech, tIdx) => {
                    const style = getTagStyle(tIdx);
                    return (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-medium tracking-normal transition-colors"
                        style={{
                          backgroundColor: style.bg,
                          color: style.color,
                        }}
                      >
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-20 text-center">
            <h3 className="text-xl font-bold text-[#141416] mb-2">No projects found in this domain</h3>
            <p className="text-sm text-[#55525c] mb-6">Select another category or view all systems.</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="px-5 py-2.5 rounded-full bg-[#14151b] text-white text-xs font-bold"
            >
              View All Systems
            </button>
          </div>
        )}

        {/* Bottom Discussion CTA Banner */}
        <div className="mt-16 sm:mt-20 p-8 sm:p-10 rounded-[32px] bg-[#ece7f0] border-0 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#141416] mb-1.5">
              Interested in collaborating on a system?
            </h3>
            <p className="text-sm text-[#55525c] max-w-xl">
              I'm always open to discussing new architectural challenges, deep learning models, or embedded firmware.
            </p>
          </div>

          <Link
            to="/#contact"
            className="px-6 py-3.5 rounded-full bg-[#14151b] hover:bg-[#252733] text-white text-sm font-bold tracking-wide transition-all shadow-xs hover:shadow-md shrink-0 no-underline"
          >
            Get In Touch →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WorkListPage;
