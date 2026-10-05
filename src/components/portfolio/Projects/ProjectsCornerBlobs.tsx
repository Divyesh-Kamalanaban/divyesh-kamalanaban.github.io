import React from 'react';

/**
 * ProjectsCornerBlobs:
 * 4 dynamic, organic corner blobs framing the Featured Projects section:
 * - Top-Left: Lime green / chartreuse (#c6fa14)
 * - Top-Right: Electric cobalt blue (#2d54fd)
 * - Bottom-Left: Warm amber orange (#ff9f00)
 * - Bottom-Right: Lime green / chartreuse (#c6fa14)
 */
export const ProjectsCornerBlobs: React.FC = () => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      <style>{`
        @keyframes blobFloatTL {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(16px, 14px) scale(1.05) rotate(1.5deg); }
          100% { transform: translate(-8px, 6px) scale(0.97) rotate(-1deg); }
        }
        @keyframes blobFloatTR {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(-18px, 16px) scale(1.06) rotate(-1.5deg); }
          100% { transform: translate(8px, -10px) scale(0.96) rotate(1deg); }
        }
        @keyframes blobFloatBL {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(16px, -14px) scale(1.05) rotate(-1deg); }
          100% { transform: translate(-8px, 8px) scale(0.97) rotate(1.5deg); }
        }
        @keyframes blobFloatBR {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(-16px, -16px) scale(1.06) rotate(1.5deg); }
          100% { transform: translate(10px, 8px) scale(0.96) rotate(-1deg); }
        }

        .animate-blob-tl {
          animation: blobFloatTL 10s ease-in-out infinite alternate;
          transform-origin: top left;
        }
        .animate-blob-tr {
          animation: blobFloatTR 12s ease-in-out infinite alternate;
          transform-origin: top right;
        }
        .animate-blob-bl {
          animation: blobFloatBL 11s ease-in-out infinite alternate;
          transform-origin: bottom left;
        }
        .animate-blob-br {
          animation: blobFloatBR 13s ease-in-out infinite alternate;
          transform-origin: bottom right;
        }
      `}</style>

      {/* Top-Left: Lime Green Chartreuse Blob */}
      <div className="absolute -top-10 -left-10 w-72 h-72 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] lg:w-[500px] lg:h-[500px] animate-blob-tl">
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 0
               L 420 0
               C 380 90, 340 140, 280 200
               C 210 270, 180 340, 130 420
               C 90 480, 45 495, 0 500
               Z"
            fill="#c6fa14"
          />
        </svg>
      </div>

      {/* Top-Right: Electric Royal Blue Blob */}
      <div className="absolute -top-10 -right-10 w-72 h-72 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] lg:w-[500px] lg:h-[500px] animate-blob-tr">
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 500 0
               L 80 0
               C 130 90, 190 150, 250 200
               C 320 260, 360 330, 410 410
               C 450 470, 480 492, 500 500
               Z"
            fill="#2d54fd"
          />
        </svg>
      </div>

      {/* Bottom-Left: Warm Amber Orange Blob */}
      <div className="absolute -bottom-6 -left-8 w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] animate-blob-bl">
        <svg
          viewBox="0 0 500 560"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 560
               L 0 90
               C 60 140, 120 200, 180 270
               C 250 350, 300 400, 380 450
               C 430 480, 470 495, 500 560
               Z"
            fill="#ff9f00"
          />
        </svg>
      </div>

      {/* Bottom-Right: Lime Green Chartreuse Blob */}
      <div className="absolute -bottom-6 -right-8 w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] lg:w-[460px] lg:h-[460px] animate-blob-br">
        <svg
          viewBox="0 0 500 560"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 500 560
               L 500 90
               C 440 140, 380 200, 320 270
               C 250 350, 200 400, 120 450
               C 70 480, 30 495, 0 560
               Z"
            fill="#c6fa14"
          />
        </svg>
      </div>
    </div>
  );
};

export default ProjectsCornerBlobs;
