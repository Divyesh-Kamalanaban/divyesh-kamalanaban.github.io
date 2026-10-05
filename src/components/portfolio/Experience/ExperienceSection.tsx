import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES_DATA, ExperienceItemDetailed } from './experienceData';
import ExperienceBlobsVisual from './ExperienceBlobsVisual';
import ExperienceRouletteWheel from './ExperienceRouletteWheel';
import ActionCard from '../common/ActionCard';
import { CompanyBrandIcon } from './CompanyLogos';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const containerRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeIndexRef = useRef<number>(0);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const scrollLockTimeoutRef = useRef<number | null>(null);

  const n = EXPERIENCES_DATA.length;
  const activeExp: ExperienceItemDetailed = EXPERIENCES_DATA[activeIndex] || EXPERIENCES_DATA[0];

  // Keep activeIndexRef in sync with state
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  // Clean up any pending programmatic scroll lock timeouts
  useEffect(() => {
    return () => {
      if (scrollLockTimeoutRef.current) {
        clearTimeout(scrollLockTimeoutRef.current);
      }
    };
  }, []);

  // GSAP ScrollTrigger pinned multi-stage scroll sequence
  useEffect(() => {
    if (!containerRef.current || !pinnedRef.current) return;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: pinnedRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.4,
        onUpdate: (self) => {
          // If programmatic scroll is in progress from button/node click, skip update
          if (isProgrammaticScrollRef.current) return;

          const p = self.progress;
          // Equal clean thresholds across all 3 experiences:
          // 0.00 to 0.35 -> Airbus (0)
          // 0.35 to 0.68 -> NIT Trichy (1)
          // 0.68 to 1.00 -> Circle Communications (2)
          let target = 0;
          if (p < 0.35) {
            target = 0;
          } else if (p < 0.68) {
            target = 1;
          } else {
            target = 2;
          }

          if (target !== activeIndexRef.current) {
            setActiveIndex(target);
          }
        },
      });

      scrollTriggerRef.current = trigger;
    }, containerRef);

    return () => ctx.revert();
  }, [n]);

  // GSAP Entrance/Morph animation on experience change
  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0.2, y: 14 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
  }, [activeIndex]);

  // Smooth programmatic transition on clicking nodes or steppers
  const handleSelect = (index: number) => {
    setActiveIndex(index);
    activeIndexRef.current = index;

    if (scrollTriggerRef.current && containerRef.current) {
      isProgrammaticScrollRef.current = true;
      if (scrollLockTimeoutRef.current) {
        clearTimeout(scrollLockTimeoutRef.current);
      }

      const st = scrollTriggerRef.current;
      // Scroll to midpoints of each phase: 0.10, 0.50, 0.90
      const targetProgress = index === 0 ? 0.10 : index === 1 ? 0.50 : 0.90;
      const targetScroll = st.start + targetProgress * (st.end - st.start);

      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth',
      });

      scrollLockTimeoutRef.current = window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, 700);
    }
  };

  const renderCardIcon = (type: string) => {
    switch (type) {
      case 'document':
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
          </svg>
        );
      case 'chart':
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
          </svg>
        );
      case 'tool':
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z" />
          </svg>
        );
      case 'people':
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-white text-[#121319] font-google-sans select-none"
      style={{ height: '300vh' }}
      aria-label="Professional Experience"
    >
      {/* Pinned Viewport Container pinned by GSAP ScrollTrigger */}
      <div
        ref={pinnedRef}
        className="w-full h-screen min-h-screen py-8 sm:py-14 md:py-18 px-6 sm:px-10 lg:px-16 flex items-center justify-center overflow-hidden relative"
      >
        {/* Dynamic Looping Abstract Blobs Background */}
        <ExperienceBlobsVisual />

        {/* Main Content Layout Container */}
        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-14 lg:gap-16">
            {/* Left Column: Proper Big Circular Arc Roulette Wheel */}
            <div className="flex justify-center shrink-0">
              <ExperienceRouletteWheel
                items={EXPERIENCES_DATA}
                activeIndex={activeIndex}
                onSelect={handleSelect}
              />
            </div>

            {/* Right Column: Detailed Experience Editorial & 4 ActionCards (No Arrows) */}
            <div
              ref={contentRef}
              className="flex-1 max-w-2xl py-2 flex flex-col justify-center"
            >
              {/* Main Organization Title with Company Brand Logo */}
              <div className="flex items-center gap-3.5 sm:gap-4 mb-1">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#edf2fb] flex items-center justify-center shrink-0 shadow-xs p-2">
                  <CompanyBrandIcon id={activeExp.id} className="w-full h-full" />
                </div>
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-[#080914] tracking-tight leading-tight">
                  {activeExp.organization}
                </h2>
              </div>

              {/* Role Title */}
              <h3 className="text-xl sm:text-2xl font-medium text-[#2d2a36] mt-1.5 leading-snug">
                {activeExp.role}
              </h3>

              {/* Metadata Chips: Period + Location + Domain Category */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 my-3.5 text-xs sm:text-sm text-[#5d5867]">
                {/* Calendar Icon + Period */}
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-[#756f7e]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{activeExp.period}</span>
                </div>

                {/* Pin Icon + Location */}
                <div className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-[#756f7e]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>{activeExp.location}</span>
                </div>

                {/* Category Badge */}
                <span
                  className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-normal"
                  style={{
                    backgroundColor: activeExp.categoryColor.bg,
                    color: activeExp.categoryColor.text,
                  }}
                >
                  {activeExp.category}
                </span>
              </div>

              {/* Description Paragraph */}
              <p className="text-sm sm:text-base md:text-[16.5px] text-[#55505c] leading-relaxed mb-6 max-w-xl">
                {activeExp.description}
              </p>

              {/* 4 Action Cards in 2x2 Grid WITHOUT ARROWS (trailingArrow={false}) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 w-full">
                {activeExp.cards.map((card) => (
                  <ActionCard
                    key={card.title}
                    title={card.title}
                    subtitle={card.subtitle}
                    icon={renderCardIcon(card.iconType)}
                    iconBg={card.iconBg}
                    iconColor={card.iconColor}
                    trailingArrow={false}
                    className="bg-[#ece7f0] hover:bg-[#e2dce8] border-0 p-4 sm:p-4.5 rounded-[22px] shadow-none hover:shadow-xs"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
