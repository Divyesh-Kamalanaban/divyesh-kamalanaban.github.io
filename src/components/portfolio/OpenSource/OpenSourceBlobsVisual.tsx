import React from 'react';

/**
 * OpenSourceBlobsVisual:
 * 4 dynamic corner blobs + 2 floating accent orbs framing the Top Open Source Contributions section:
 * - Top-Left: Lime green chartreuse (#c6fa14)
 * - Top-Right: Electric royal blue (#2954fd)
 * - Floating Orbs: Royal blue circle (#2954fd) and Lime circle (#c6fa14) near top right
 * - Bottom-Left: Warm golden amber orange (#ffa200)
 * - Bottom-Right: Lime green chartreuse (#c6fa14)
 */
export const OpenSourceBlobsVisual: React.FC = () => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      <style>{`
        @keyframes osBlobFloatTL {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(14px, 16px) scale(1.04) rotate(1.5deg); }
          100% { transform: translate(-6px, 8px) scale(0.98) rotate(-1deg); }
        }
        @keyframes osBlobFloatTR {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(-16px, 14px) scale(1.05) rotate(-1.5deg); }
          100% { transform: translate(6px, -8px) scale(0.97) rotate(1deg); }
        }
        @keyframes osBlobFloatBL {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(14px, -12px) scale(1.04) rotate(-1deg); }
          100% { transform: translate(-8px, 6px) scale(0.98) rotate(1.2deg); }
        }
        @keyframes osBlobFloatBR {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(-14px, -14px) scale(1.05) rotate(1.2deg); }
          100% { transform: translate(8px, 6px) scale(0.97) rotate(-1deg); }
        }
        @keyframes osOrbFloatBlue {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-8px, -12px) scale(1.06); }
          100% { transform: translate(6px, 8px) scale(0.95); }
        }
        @keyframes osOrbFloatLime {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(10px, 8px) scale(1.08); }
          100% { transform: translate(-6px, -10px) scale(0.94); }
        }

        .animate-os-blob-tl {
          animation: osBlobFloatTL 11s ease-in-out infinite alternate;
          transform-origin: top left;
        }
        .animate-os-blob-tr {
          animation: osBlobFloatTR 13s ease-in-out infinite alternate;
          transform-origin: top right;
        }
        .animate-os-blob-bl {
          animation: osBlobFloatBL 12s ease-in-out infinite alternate;
          transform-origin: bottom left;
        }
        .animate-os-blob-br {
          animation: osBlobFloatBR 14s ease-in-out infinite alternate;
          transform-origin: bottom right;
        }
        .animate-os-orb-blue {
          animation: osOrbFloatBlue 7s ease-in-out infinite alternate;
        }
        .animate-os-orb-lime {
          animation: osOrbFloatLime 6s ease-in-out infinite alternate;
        }
      `}</style>

      {/* Top-Left: Lime Green Chartreuse Blob */}
      <div className="absolute -top-12 -left-12 w-64 h-64 sm:w-80 sm:h-80 md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px] animate-os-blob-tl">
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 0
               L 430 0
               C 390 85, 350 135, 290 195
               C 220 265, 185 330, 130 410
               C 90 470, 45 490, 0 500
               Z"
            fill="#c6fa14"
          />
        </svg>
      </div>

      {/* Top-Right: Royal Cobalt Blue Blob */}
      <div className="absolute -top-12 -right-12 w-64 h-64 sm:w-80 sm:h-80 md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px] animate-os-blob-tr">
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 500 0
               L 75 0
               C 125 85, 185 145, 245 195
               C 315 255, 355 320, 405 400
               C 445 460, 475 485, 500 500
               Z"
            fill="#2954fd"
          />
        </svg>
      </div>

      {/* Floating Orbs near Top Right */}
      <div className="absolute top-10 sm:top-14 right-28 sm:right-44 md:right-72 lg:right-96 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-[#2954fd] shadow-sm animate-os-orb-blue" />
      <div className="absolute top-20 sm:top-24 right-16 sm:right-32 md:right-56 lg:right-80 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-[#c6fa14] shadow-sm animate-os-orb-lime" />

      {/* Bottom-Left: Warm Golden Amber Blob */}
      <div className="absolute -bottom-6 -left-8 w-64 h-64 sm:w-80 sm:h-80 md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] animate-os-blob-bl">
        <svg
          viewBox="0 0 500 560"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 560
               L 0 85
               C 55 135, 115 195, 175 260
               C 240 340, 290 390, 370 440
               C 420 470, 460 488, 500 560
               Z"
            fill="#ffa200"
          />
        </svg>
      </div>

      {/* Bottom-Right: Lime Green Chartreuse Blob */}
      <div className="absolute -bottom-6 -right-8 w-64 h-64 sm:w-80 sm:h-80 md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] animate-os-blob-br">
        <svg
          viewBox="0 0 500 560"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 500 560
               L 500 85
               C 435 135, 375 195, 315 260
               C 245 340, 195 390, 115 440
               C 65 470, 25 488, 0 560
               Z"
            fill="#c6fa14"
          />
        </svg>
      </div>
    </div>
  );
};

export default OpenSourceBlobsVisual;

