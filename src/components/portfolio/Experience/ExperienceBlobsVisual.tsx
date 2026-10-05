import React from 'react';

/**
 * ExperienceBlobsVisual:
 * Dynamic, smoothly animated looping abstract blobs framing the Experience section:
 * - Top-center / top-left: Chartreuse / lime green (#c6fa14)
 * - Top-right: Vibrant electric cobalt blue (#2954fd)
 * - Floating green orb near top-right: Spring green (#12db52)
 * - Bottom-left: Warm golden amber orange (#ffa200)
 * - Bottom-center/right: Warm amber golden (#ffa800)
 */
export const ExperienceBlobsVisual: React.FC = () => {
  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      <style>{`
        @keyframes expBlobFloatTop {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(18px, 14px) scale(1.05); }
          100% { transform: translate(-10px, 8px) scale(0.97); }
        }
        @keyframes expBlobFloatBlue {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(-20px, 16px) scale(1.06) rotate(-2deg); }
          100% { transform: translate(10px, -12px) scale(0.96) rotate(1.5deg); }
        }
        @keyframes expOrbBounce {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(8px, -14px) scale(1.08); }
          100% { transform: translate(-6px, 10px) scale(0.95); }
        }
        @keyframes expBlobFloatOrange {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(16px, -14px) scale(1.04); }
          100% { transform: translate(-12px, 10px) scale(0.98); }
        }
        @keyframes expBlobFloatAmber {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-14px, -18px) scale(1.05); }
          100% { transform: translate(12px, 8px) scale(0.96); }
        }

        .animate-exp-top {
          animation: expBlobFloatTop 12s ease-in-out infinite alternate;
          transform-origin: top center;
        }
        .animate-exp-blue {
          animation: expBlobFloatBlue 14s ease-in-out infinite alternate;
          transform-origin: top right;
        }
        .animate-exp-orb {
          animation: expOrbBounce 8s ease-in-out infinite alternate;
          transform-origin: center;
        }
        .animate-exp-orange {
          animation: expBlobFloatOrange 11s ease-in-out infinite alternate;
          transform-origin: bottom left;
        }
        .animate-exp-amber {
          animation: expBlobFloatAmber 13s ease-in-out infinite alternate;
          transform-origin: bottom center;
        }
      `}</style>

      {/* Top Center-Right: Large Chartreuse / Lime Green Blob */}
      <div className="absolute -top-24 left-[38%] w-[520px] h-[480px] lg:w-[650px] lg:h-[580px] animate-exp-top">
        <svg
          viewBox="0 0 600 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 120 0
               C 180 80, 240 160, 310 180
               C 390 200, 480 160, 560 120
               C 620 90, 600 0, 600 0
               L 0 0
               C 20 50, 70 80, 120 0
               Z"
            fill="#c6fa14"
          />
        </svg>
      </div>

      {/* Floating Emerald Green Orb */}
      <div className="absolute top-8 right-[18%] w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 animate-exp-orb">
        <div className="w-full h-full rounded-full bg-[#12db52] shadow-sm" />
      </div>

      {/* Top-Right & Right Edge: Electric Royal Blue Blob */}
      <div className="absolute -top-16 -right-16 w-80 h-96 sm:w-[460px] sm:h-[540px] lg:w-[580px] lg:h-[640px] animate-exp-blue">
        <svg
          viewBox="0 0 500 600"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 500 0
               L 160 0
               C 220 80, 290 140, 320 230
               C 350 320, 330 420, 370 500
               C 400 560, 450 590, 500 600
               Z"
            fill="#2954fd"
          />
        </svg>
      </div>

      {/* Bottom-Left: Warm Golden Orange Blob */}
      <div className="absolute -bottom-16 -left-16 w-80 h-80 sm:w-[440px] sm:h-[440px] lg:w-[520px] lg:h-[520px] animate-exp-orange">
        <svg
          viewBox="0 0 500 500"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 500
               L 0 160
               C 70 200, 140 260, 210 320
               C 290 390, 360 440, 440 500
               Z"
            fill="#ffa200"
          />
        </svg>
      </div>

      {/* Bottom Center / Right: Warm Golden Amber Waves */}
      <div className="absolute -bottom-20 left-[42%] w-[480px] h-[340px] lg:w-[560px] lg:h-[400px] animate-exp-amber">
        <svg
          viewBox="0 0 600 400"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 400
               C 60 330, 150 280, 260 270
               C 380 260, 480 310, 580 400
               Z"
            fill="#ffa800"
          />
        </svg>
      </div>
    </div>
  );
};

export default ExperienceBlobsVisual;
