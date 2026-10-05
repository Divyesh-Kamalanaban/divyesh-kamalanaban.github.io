import React from 'react';
import { ExperienceItemDetailed } from './experienceData';
import { CompanyBrandIcon } from './CompanyLogos';

export interface ExperienceRouletteWheelProps {
  items: ExperienceItemDetailed[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const ExperienceRouletteWheel: React.FC<ExperienceRouletteWheelProps> = ({
  items,
  activeIndex,
  onSelect,
}) => {
  // Render authentic company brand logos for the nodes
  const renderItemIcon = (item: ExperienceItemDetailed) => {
    const brand = <CompanyBrandIcon id={item.id} className="w-8 h-8" />;
    if (brand) return brand;

    switch (item.iconType) {
      case 'plane':
        return (
          <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </svg>
        );
      case 'bolt':
        return (
          <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
            <path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66.19-.34.05-.08.07-.12C8.48 10.94 10.42 7.54 13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15C12.96 17.55 11 21 11 21z" />
          </svg>
        );
      case 'chat':
        return (
          <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.17L4 17.17V4h16v12z" />
          </svg>
        );
      case 'code':
        return (
          <svg className="w-6 h-6 text-white fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="6" />
          </svg>
        );
    }
  };

  // Dynamic circular arc geometry calculated for ANY number of items N >= 2
  const viewBoxWidth = 340;
  const viewBoxHeight = 520;
  const xStart = 65;
  const yStart = 60;
  const xEnd = 65;
  const yEnd = 460;
  const radius = 340;

  // Circle center calculation for exact circular arc
  const halfChord = (yEnd - yStart) / 2; // 200
  const d = Math.sqrt(radius * radius - halfChord * halfChord); // ~274.95
  const cx = xStart - d; // ~-209.95
  const cy = (yStart + yEnd) / 2; // 260

  const n = items.length;

  // Calculate mathematically exact node positions along the circular arc for all items
  const nodePositions = items.map((_, index) => {
    const t = n > 1 ? index / (n - 1) : 0.5;
    const y = yStart + t * (yEnd - yStart);
    const x = cx + Math.sqrt(Math.max(0, radius * radius - Math.pow(y - cy, 2)));
    return { x, y };
  });

  return (
    <div className="relative flex flex-col items-center select-none w-72 sm:w-80 md:w-[360px]">
      {/* Top Stepper Controls Pill */}
      <div className="flex items-center gap-2 mb-4 sm:mb-6">
        <button
          type="button"
          onClick={() => onSelect(Math.max(0, activeIndex - 1))}
          disabled={activeIndex === 0}
          className="w-8 h-8 rounded-full bg-[#f5eff7] hover:bg-[#eae3ef] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-[#554f60] transition-colors cursor-pointer shadow-2xs"
          aria-label="Previous experience"
        >
          <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-[2.5]" viewBox="0 0 24 24">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>

        <span className="font-google-sans text-sm font-semibold text-[#484252] px-2">
          {activeIndex + 1} / {items.length}
        </span>

        <button
          type="button"
          onClick={() => onSelect(Math.min(items.length - 1, activeIndex + 1))}
          disabled={activeIndex === items.length - 1}
          className="w-8 h-8 rounded-full bg-[#f1ebf4] hover:bg-[#eae3ef] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center text-[#554f60] transition-colors cursor-pointer shadow-2xs"
          aria-label="Next experience"
        >
          <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-[2.5]" viewBox="0 0 24 24">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      {/* The Circular Arc Roulette Graphic Container */}
      <div className="relative w-full h-[480px] sm:h-[520px]">
        {/* Background SVG Circular Arc Line: guaranteed 100% match with calculated nodes */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d={`M ${xStart} ${yStart} A ${radius} ${radius} 0 0 1 ${xEnd} ${yEnd}`}
            stroke="#d4cddc"
            strokeWidth="2.5"
            strokeDasharray="4 5"
          />
        </svg>

        {/* Dynamic Nodes Along the Arc: Centered anchors eliminate any alignment drift */}
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          const pos = nodePositions[index];
          const xPercent = (pos.x / viewBoxWidth) * 100;
          const yPercent = (pos.y / viewBoxHeight) * 100;

          return (
            <div
              key={item.id}
              onClick={() => onSelect(index)}
              style={{
                left: `${xPercent}%`,
                top: `${yPercent}%`,
              }}
              className="absolute -translate-x-7 -translate-y-7 flex items-center cursor-pointer group transition-all duration-300"
            >
              {/* Centered Node Indicator Anchor: (56px x 56px) centers both active badge and inactive dot exactly on (pos.x, pos.y) */}
              <div className="w-14 h-14 flex items-center justify-center shrink-0">
                {isActive ? (
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform duration-300 scale-105"
                    style={{ backgroundColor: item.badgeColor }}
                  >
                    {renderItemIcon(item)}
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full bg-[#ded6e4] group-hover:bg-[#c3b6ce] group-hover:scale-125 transition-all duration-200 border-2 border-white shadow-xs" />
                )}
              </div>

              {/* Text Pill or Label strictly positioned next to the centered anchor */}
              <div className="ml-3 shrink-0">
                {isActive ? (
                  <div className="px-5 py-2.5 rounded-full bg-[#edf2fb] text-[#05060f] font-bold text-base sm:text-[17px] whitespace-nowrap shadow-xs flex items-center transition-all duration-300">
                    <span>{item.wheelLabel}</span>
                  </div>
                ) : (
                  <span className="font-google-sans text-sm sm:text-base font-medium text-[#6c6576] group-hover:text-[#181622] group-hover:translate-x-1 whitespace-nowrap transition-all duration-200">
                    {item.wheelLabel}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExperienceRouletteWheel;
