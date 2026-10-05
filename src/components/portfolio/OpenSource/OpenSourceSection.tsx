import React from 'react';
import OpenSourceBlobsVisual from './OpenSourceBlobsVisual';
import { OPEN_SOURCE_CONTRIBUTIONS, OpenSourceContribution } from '../../../data/openSource';
import {
  SleeQCBanner,
  GridifixBanner,
  SeaQuencedBanner,
  TortovoiceBanner,
  ZeekSightBanner,
  MoreProjectsBanner,
} from '../Projects/ProjectBanners';

export const OpenSourceSection: React.FC = () => {
  const renderBanner = (type: OpenSourceContribution['bannerType']) => {
    switch (type) {
      case 'onnxruntime':
        return <SleeQCBanner />;
      case 'transformers':
        return <GridifixBanner />;
      case 'langchain':
        return <SeaQuencedBanner />;
      case 'nextjs':
        return <TortovoiceBanner />;
      case 'ollama':
        return <ZeekSightBanner />;
      case 'evals':
        return <MoreProjectsBanner />;
      default:
        return null;
    }
  };

  const renderPlatformIcon = (platform?: string) => {
    switch (platform) {
      case 'kaggle':
        return (
          <div className="w-8 h-8 rounded-xl bg-[#e0f7f8] flex items-center justify-center shrink-0 shadow-xs" title="Kaggle Dataset">
            <svg viewBox="0 0 32 32" className="w-4.5 h-4.5 fill-[#20BEFF]" aria-hidden="true">
              <path d="M18.8 16.5L25.3 7H20.6L15.4 14.6V7H11.5v18h3.9v-7.1l5.5 7.1h4.9L18.8 16.5z" />
            </svg>
          </div>
        );
      case 'huggingface':
        return (
          <div className="w-8 h-8 rounded-xl bg-[#fef3c7] flex items-center justify-center shrink-0 shadow-xs" title="Hugging Face Model">
            <svg viewBox="0 0 36 36" className="w-5 h-5 fill-none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="18" cy="18" r="15" fill="#FFD21E" />
              <path d="M12 13C12.5 11.5 14.5 11.5 15 13" stroke="#5C3400" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M21 13C21.5 11.5 23.5 11.5 24 13" stroke="#5C3400" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M12.5 19C14 23 22 23 23.5 19" stroke="#5C3400" strokeWidth="2.2" strokeLinecap="round" fill="#FFFFFF" />
              <circle cx="10" cy="18" r="2" fill="#FF8A8A" />
              <circle cx="26" cy="18" r="2" fill="#FF8A8A" />
            </svg>
          </div>
        );
      case 'github':
      default:
        return (
          <div className="w-8 h-8 rounded-xl bg-[#e8e4ed] flex items-center justify-center shrink-0 shadow-xs text-[#18181b]" title="GitHub Repository">
            <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </div>
        );
    }
  };

  return (
    <section
      id="open-source"
      className="relative w-full min-h-screen bg-white text-[#141416] py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-12 flex flex-col justify-center overflow-hidden font-google-sans"
      aria-label="Top Open Source Contributions"
    >
      {/* 4 Corner Blobs + 2 Floating Orbs Background Visual */}
      <OpenSourceBlobsVisual />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            {/* Main Section Heading */}
            <h2 className="text-4xl sm:text-5xl md:text-[54px] lg:text-[60px] font-extrabold text-[#111827] tracking-tight leading-[1.08] mb-3 font-google-sans">
              Top Open Source<br />Contributions
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#5f6368] leading-relaxed max-w-xl font-normal font-google-sans">
              Contributing to tools, libraries, datasets, and research that make{' '}
              <br className="hidden sm:inline" />
              AI, edge devices, and open-source ecosystems better.
            </p>
          </div>

          {/* CTA Button: View all contributions */}
          <div className="shrink-0 pb-1">
            <a
              href="https://github.com/Divyesh-Kamalanaban"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e0e9fa] hover:bg-[#d4e1f7] text-[#1c2e63] font-medium text-sm sm:text-[15px] transition-all duration-200 shadow-xs hover:shadow-sm hover:scale-[1.02] active:scale-[0.98] select-none no-underline"
            >
              <span>View all contributions</span>
              <span className="text-lg leading-none" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* 6 Cards Grid: 3 columns x 2 rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item) => (
            <a
              key={item.id}
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col bg-[#ece7f0] hover:bg-[#e2dce8] rounded-[24px] sm:rounded-[26px] overflow-hidden border-0 shadow-none hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 no-underline cursor-pointer select-none"
              aria-label={`View ${item.repo}`}
            >
              {/* Top Banner with exact Artwork */}
              <div className="w-full h-44 sm:h-48 md:h-52 relative overflow-hidden shrink-0 select-none">
                {renderBanner(item.bannerType)}
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-5 flex flex-col justify-between flex-1">
                {/* Top Row: Platform Icon + (Repo Title & Arrow Button) + Description */}
                <div className="flex items-start gap-3.5">
                  {/* Platform Brand Icon (GitHub, Kaggle, Hugging Face) */}
                  <div className="shrink-0 pt-0.5">
                    {renderPlatformIcon(item.platform)}
                  </div>

                  {/* Main Header Content Column */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[15.5px] sm:text-base font-bold text-[#111827] tracking-tight group-hover:text-black transition-colors truncate">
                        {item.repo}
                      </h3>

                      {/* Circular Action Arrow Button */}
                      <div
                        className="w-8 h-8 rounded-full bg-[#dfd8e7] group-hover:bg-[#d3c9de] flex items-center justify-center text-[#18181b] transition-all duration-200 shrink-0"
                        aria-hidden="true"
                      >
                        <svg
                          className="w-4 h-4 text-[#18181b] group-hover:translate-x-0.5 transition-transform duration-200"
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
                    <p className="text-xs sm:text-[13.5px] text-[#5f6368] leading-relaxed mt-1 line-clamp-2 min-h-[38px]">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Language Pill + Stats (PRs, Issues, Stars) */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-4 pt-1">
                  {/* Language Pill */}
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold tracking-normal transition-colors"
                    style={{
                      backgroundColor: item.languageColor.bg,
                      color: item.languageColor.text,
                    }}
                  >
                    {item.language}
                  </span>

                  {/* Stats Group */}
                  <div className="flex items-center gap-3 sm:gap-3.5 text-xs text-[#5f6368] font-medium">
                    {/* PRs */}
                    <div className="flex items-center gap-1.5" title={`${item.prs} Pull Requests`}>
                      <svg
                        className="w-3.5 h-3.5 text-[#5f6368]"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="4" cy="4" r="2" />
                        <circle cx="4" cy="12" r="2" />
                        <circle cx="12" cy="5" r="2" />
                        <path d="M4 6v4M12 7c0 2.5-3 3-8 3" />
                      </svg>
                      <span>{item.prs} {item.prs === 1 ? 'PR' : 'PRs'}</span>
                    </div>

                    {/* Issues */}
                    <div className="flex items-center gap-1.5" title={`${item.issues} Issues`}>
                      <svg
                        className="w-3.5 h-3.5 text-[#5f6368]"
                        viewBox="0 0 16 16"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                        <path
                          fillRule="evenodd"
                          d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{item.issues} Issues</span>
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-1.5" title={`${item.stars} Stars`}>
                      <svg
                        className="w-3.5 h-3.5 text-[#5f6368]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      <span>{item.stars}</span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpenSourceSection;

