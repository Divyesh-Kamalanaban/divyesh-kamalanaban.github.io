import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectBySlug, projects, Project } from '../../data/projects';
import Button from '../../components/material/Button';
import Chip from '../../components/material/Chip';
import Icon from '../../components/material/Icon';
import {
  SleeQCBanner,
  GridifixBanner,
  SeaQuencedBanner,
  TortovoiceBanner,
  ZeekSightBanner,
  MoreProjectsBanner,
} from '../../components/portfolio/Projects/ProjectBanners';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <div className="py-28 m3-grid-container text-center min-h-[70vh] flex flex-col items-center justify-center font-google-sans">
        <div className="w-16 h-16 rounded-full bg-[var(--md-sys-color-error-container)] text-[var(--md-sys-color-error)] flex items-center justify-center mb-6">
          <Icon name="error" size={32} />
        </div>
        <h2 className="typescale-headline-large text-3xl font-extrabold text-[var(--md-sys-color-on-surface)] mb-3">
          Project Not Found
        </h2>
        <p className="typescale-body-large text-[var(--md-sys-color-on-surface-variant)] mb-8 max-w-md">
          The requested project "{slug}" could not be located in the engineering catalog.
        </p>
        <Button variant="filled" to="/work" icon="arrow_back">
          Back to Selected Work
        </Button>
      </div>
    );
  }

  // Find previous and next project for bottom carousel navigation
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject: Project =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject: Project =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const renderProjectBanner = (projectSlug: string) => {
    switch (projectSlug) {
      case 'sleeqc':
        return <SleeQCBanner className="w-full h-full" />;
      case 'gridifix':
        return <GridifixBanner className="w-full h-full" />;
      case 'sea-quenced':
        return <SeaQuencedBanner className="w-full h-full" />;
      case 'tortovoice':
        return <TortovoiceBanner className="w-full h-full" />;
      case 'zeeksight':
        return <ZeekSightBanner className="w-full h-full" />;
      default:
        return <MoreProjectsBanner className="w-full h-full" />;
    }
  };

  return (
    <article className="py-8 sm:py-12 md:py-16 bg-white text-[#121319] font-google-sans animate-fade-in">
      <div className="m3-grid-container max-w-5xl">
        {/* Top Navigation Bar: Breadcrumb & Share */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-[#325dfd] hover:text-[#1842d8] font-bold text-sm tracking-wide transition-colors group no-underline"
          >
            <span className="w-8 h-8 rounded-full bg-[#f0f4ff] group-hover:bg-[#e0ebff] flex items-center justify-center transition-colors">
              <Icon name="arrow_back" size={18} />
            </span>
            <span>Back to Selected Work</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              type="button"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#f4f2f7] hover:bg-[#eae6f2] text-[#4d4a55] transition-all cursor-pointer border border-[#e5e0ec]"
              aria-label="Share project link"
            >
              <Icon name="share" size={15} />
              <span>{copied ? 'Link Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Hero Visual Art Banner */}
        <div className="w-full h-56 sm:h-72 md:h-96 rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-black/5 relative mb-8 group">
          {renderProjectBanner(project.slug)}

          {/* Floating Key Stat Pill */}
          {project.keyStat && (
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 px-4 py-2 rounded-2xl bg-black/75 backdrop-blur-md text-white font-mono text-xs sm:text-sm font-semibold tracking-wide border border-white/20 shadow-lg">
              ✦ {project.keyStat}
            </div>
          )}
        </div>

        {/* Project Header Info */}
        <div className="mb-8">
          {/* Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#0d0e15] tracking-tight leading-[1.08] mb-4">
            {project.title}
          </h1>

          {/* Metadata Chips Row */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#edf2fe] text-[#2554fc] uppercase tracking-wider">
              {project.category || 'Engineering System'}
            </span>

            {project.status && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#f4f2f7] text-[#49454f] border border-[#e7e1ef]">
                {project.status}
              </span>
            )}

            {project.year && (
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#f8f9fa] text-[#716e7a] border border-[#e9ecef]">
                {project.year}
              </span>
            )}
          </div>

          {/* Short Tagline / Executive Summary */}
          <p className="text-lg sm:text-xl md:text-2xl text-[#4a4754] font-normal leading-relaxed mb-6 max-w-3xl">
            {project.shortDescription}
          </p>

          {/* Action CTAs: GitHub & Demo */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pb-8 border-b border-[#ece6f0]">
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#14151b] hover:bg-[#252733] text-white text-sm font-bold tracking-wide transition-all shadow-xs hover:shadow-md hover:-translate-y-0.5 no-underline"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
                <span>GitHub Repository</span>
                <Icon name="open_in_new" size={16} className="opacity-70" />
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#edf2fe] hover:bg-[#e0e9fd] text-[#2554fc] text-sm font-bold tracking-wide transition-all shadow-xs hover:shadow-md hover:-translate-y-0.5 no-underline"
              >
                <Icon name="rocket_launch" size={18} />
                <span>Live Demo / Artifact</span>
                <Icon name="open_in_new" size={16} className="opacity-70" />
              </a>
            )}

            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#f4f2f7] hover:bg-[#ebe7f2] text-[#3c3944] text-sm font-bold tracking-wide transition-all no-underline ml-auto"
            >
              <Icon name="chat" size={18} />
              <span>Discuss Architecture</span>
            </Link>
          </div>
        </div>

        {/* Mission Banner */}
        {project.mission && (
          <div className="mb-12 p-6 sm:p-7 rounded-[28px] bg-[#ece7f0] border-0">
            <div className="flex items-center gap-2.5 mb-2 text-[#325dfd]">
              <Icon name="flag" size={20} />
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#55525e]">
                SYSTEM MISSION
              </span>
            </div>
            <p className="text-base sm:text-lg text-[#1e1e24] font-medium leading-relaxed">
              "{project.mission}"
            </p>
          </div>
        )}

        {/* Dual Bento: The Technical Problem vs. The Architectural Approach */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {project.problem && (
            <div className="p-6 sm:p-7 rounded-[28px] bg-[#feecef] border-0">
              <div className="flex items-center gap-2.5 mb-3 text-[#dc2626]">
                <div className="w-8 h-8 rounded-full bg-[#fee2e2] flex items-center justify-center">
                  <Icon name="error" size={18} />
                </div>
                <h3 className="text-lg font-bold text-[#141416]">The Technical Challenge</h3>
              </div>
              <p className="text-sm sm:text-base text-[#4d4747] leading-relaxed">
                {project.problem}
              </p>
            </div>
          )}

          {project.approach && (
            <div className="p-6 sm:p-7 rounded-[28px] bg-[#e8f0fe] border-0">
              <div className="flex items-center gap-2.5 mb-3 text-[#2563eb]">
                <div className="w-8 h-8 rounded-full bg-[#dbeafe] flex items-center justify-center">
                  <Icon name="lightbulb" size={18} />
                </div>
                <h3 className="text-lg font-bold text-[#141416]">The Architectural Approach</h3>
              </div>
              <p className="text-sm sm:text-base text-[#3b4352] leading-relaxed">
                {project.approach}
              </p>
            </div>
          )}
        </div>

        {/* System Architecture Pipeline */}
        {project.architecture && project.architecture.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-full bg-[#edf2fe] text-[#2554fc] flex items-center justify-center">
                <Icon name="account_tree" size={18} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#141416]">
                Architecture & Pipeline Stages
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.architecture.map((item, idx) => {
                const parts = item.split(': ');
                const title = parts.length > 1 ? parts[0] : `Stage 0${idx + 1}`;
                const detail = parts.length > 1 ? parts.slice(1).join(': ') : item;

                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#ece7f0] hover:bg-[#e2dce8] border-0 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#325dfd] uppercase tracking-wider font-mono">
                          STEP 0{idx + 1}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#325dfd]" />
                      </div>
                      <h4 className="text-base font-bold text-[#141416] mb-1.5">{title}</h4>
                      <p className="text-xs sm:text-sm text-[#55525e] leading-relaxed">{detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Implementation Nuances & Empirical Results Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
          {/* Implementation Highlights */}
          {project.implementation && project.implementation.length > 0 && (
            <div className="p-6 sm:p-7 rounded-[28px] bg-[#ece7f0] border-0">
              <div className="flex items-center gap-2.5 mb-4 text-[#0d9488]">
                <div className="w-8 h-8 rounded-full bg-[#ccfbf1] flex items-center justify-center">
                  <Icon name="build" size={18} />
                </div>
                <h3 className="text-lg font-bold text-[#141416]">Technical Implementation</h3>
              </div>

              <ul className="flex flex-col gap-3 pl-0 list-none">
                {project.implementation.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4d4a55] leading-relaxed">
                    <span className="text-[#0d9488] font-bold text-sm shrink-0">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Empirical Benchmarks */}
          {project.results && project.results.length > 0 && (
            <div className="p-6 sm:p-7 rounded-[28px] bg-[#ece7f0] border-0">
              <div className="flex items-center gap-2.5 mb-4 text-[#16a34a]">
                <div className="w-8 h-8 rounded-full bg-[#dcfce7] flex items-center justify-center">
                  <Icon name="verified" size={18} />
                </div>
                <h3 className="text-lg font-bold text-[#141416]">Empirical Results & Benchmarks</h3>
              </div>

              <ul className="flex flex-col gap-3 pl-0 list-none">
                {project.results.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#141416] font-medium leading-relaxed">
                    <span className="text-[#16a34a] font-bold text-sm shrink-0">★</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Engineering Takeaways / Lessons */}
        {project.lessons && project.lessons.length > 0 && (
          <div className="p-6 sm:p-8 rounded-[28px] bg-[#ece7f0] border-0 mb-12 relative overflow-hidden">
            <div className="flex items-center gap-2.5 mb-3 text-[#7c3aed]">
              <div className="w-8 h-8 rounded-full bg-[#ede9fe] flex items-center justify-center">
                <Icon name="psychology" size={18} />
              </div>
              <h3 className="text-lg font-bold text-[#141416]">Engineering Takeaways & Insights</h3>
            </div>

            <div className="flex flex-col gap-3">
              {project.lessons.map((lesson, idx) => (
                <p key={idx} className="text-sm sm:text-base text-[#383542] leading-relaxed italic border-l-2 border-[#7c3aed]/40 pl-4 py-1">
                  "{lesson}"
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Chip Cloud */}
        <div className="mb-14 pt-6 border-t border-[#ece6f0]">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#716e7a] mb-3">
            VERIFIED TECHNOLOGIES & TOOLS USED
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#f4f2f7] hover:bg-[#eae6f2] text-[#1c1b22] border border-[#e5e0ec] transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Project Navigator (Previous / Next Carousel) */}
        <div className="pt-8 border-t border-[#ece6f0]">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#716e7a] mb-4 text-center sm:text-left">
            EXPLORE MORE SYSTEMS
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Previous Project Card */}
            <Link
              to={`/work/${prevProject.slug}`}
              className="p-5 rounded-2xl bg-[#ece7f0] hover:bg-[#e2dce8] border-0 hover:shadow-xs hover:-translate-y-0.5 transition-all group no-underline flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-bold text-[#716e7a] uppercase tracking-wider flex items-center gap-1 mb-1">
                  <Icon name="arrow_back" size={14} /> Previous Project
                </span>
                <h4 className="text-base font-bold text-[#141416] group-hover:text-[#325dfd] transition-colors">
                  {prevProject.title}
                </h4>
                <p className="text-xs text-[#55525e] mt-1 line-clamp-2">
                  {prevProject.shortDescription}
                </p>
              </div>
            </Link>

            {/* Next Project Card */}
            <Link
              to={`/work/${nextProject.slug}`}
              className="p-5 rounded-2xl bg-[#ece7f0] hover:bg-[#e2dce8] border-0 hover:shadow-xs hover:-translate-y-0.5 transition-all group no-underline flex flex-col justify-between text-right sm:text-right"
            >
              <div>
                <span className="text-[11px] font-bold text-[#716e7a] uppercase tracking-wider flex items-center justify-end gap-1 mb-1">
                  Next Project <Icon name="arrow_forward" size={14} />
                </span>
                <h4 className="text-base font-bold text-[#141416] group-hover:text-[#325dfd] transition-colors">
                  {nextProject.title}
                </h4>
                <p className="text-xs text-[#55525e] mt-1 line-clamp-2">
                  {nextProject.shortDescription}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectDetailPage;
