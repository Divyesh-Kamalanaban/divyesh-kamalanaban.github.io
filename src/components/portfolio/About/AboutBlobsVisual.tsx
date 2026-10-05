import React, { useEffect, useState } from 'react';

export const AboutBlobsVisual: React.FC = () => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 16;
      const y = (e.clientY / innerHeight - 0.5) * 16;
      setMouseOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full absolute inset-0"
        viewBox="0 0 1000 562.5"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <style>{`
            @keyframes about-lime-wave {
              0% { transform: translate(0px, 0px) scale(1); }
              50% { transform: translate(-6px, 4px) scale(1.01, 1.015); }
              100% { transform: translate(0px, 0px) scale(1); }
            }

            @keyframes about-olive-sway {
              0% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
              50% { transform: translate(-8px, -6px) rotate(-0.6deg) scale(1.015, 1.02); }
              100% { transform: translate(0px, 0px) rotate(0deg) scale(1); }
            }

            @keyframes about-yellow-breathe {
              0% { transform: translate(0px, 0px) scale(1); }
              50% { transform: translate(6px, -8px) scale(1.012, 1.025); }
              100% { transform: translate(0px, 0px) scale(1); }
            }

            @keyframes about-emerald-bob {
              0% { transform: translateY(0px) rotate(0deg) scale(1); }
              50% { transform: translateY(-14px) rotate(1.5deg) scale(1.03, 0.98); }
              100% { transform: translateY(0px) rotate(0deg) scale(1); }
            }

            .anim-lime-wave {
              animation: about-lime-wave 12s ease-in-out infinite;
              transform-origin: 500px 200px;
            }

            .anim-olive-crescent {
              animation: about-olive-sway 10s ease-in-out infinite;
              transform-origin: 735px 300px;
            }

            .anim-yellow-dome {
              animation: about-yellow-breathe 8.2s ease-in-out infinite;
              transform-origin: 735px 350px;
            }

            .anim-emerald-oval {
              animation: about-emerald-bob 6s ease-in-out infinite;
              transform-origin: 735px 48px;
            }
          `}</style>
        </defs>

        {/* 1. LAYER 1 (BACK): CHARTREUSE / LIME GREEN WAVE BOUNDARY (#c8f915) */}
        <g
          className="anim-lime-wave transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * 0.3}px, ${mouseOffset.y * 0.3}px)`,
          }}
        >
          <path
            fill="#c8f915"
            d="M 530,-35 C 505,50 480,110 480,165 C 480,220 500,260 520,320 C 540,380 545,460 535,562.5 L 1000,562.5 L 1000,-35 Z"
          >
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              values="
                M 530,-35 C 505,50 480,110 480,165 C 480,220 500,260 520,320 C 540,380 545,460 535,562.5 L 1000,562.5 L 1000,-35 Z;
                M 522,-35 C 498,55 472,115 472,170 C 472,225 492,265 515,325 C 535,385 542,465 530,562.5 L 1000,562.5 L 1000,-35 Z;
                M 538,-35 C 512,45 488,105 488,160 C 488,215 508,255 525,315 C 545,375 548,455 540,562.5 L 1000,562.5 L 1000,-35 Z;
                M 530,-35 C 505,50 480,110 480,165 C 480,220 500,260 520,320 C 540,380 545,460 535,562.5 L 1000,562.5 L 1000,-35 Z
              "
            />
          </path>
        </g>

        {/* 2. LAYER 2 (MIDDLE-BACK): OLIVE / FOREST GREEN CRESCENT (#538903) */}
        <g
          className="anim-olive-crescent transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * 0.5}px, ${mouseOffset.y * 0.5}px)`,
          }}
        >
          <path
            fill="#538903"
            d="M 735,52 C 600,75 515,160 490,260 C 475,320 520,380 540,460 C 548,510 540,545 535,562.5 L 1000,562.5 L 1000,80 C 880,55 790,50 735,52 Z"
          >
            <animate
              attributeName="d"
              dur="10s"
              repeatCount="indefinite"
              values="
                M 735,52 C 600,75 515,160 490,260 C 475,320 520,380 540,460 C 548,510 540,545 535,562.5 L 1000,562.5 L 1000,80 C 880,55 790,50 735,52 Z;
                M 735,46 C 590,70 505,155 482,250 C 468,310 512,370 534,450 C 542,500 536,540 530,562.5 L 1000,562.5 L 1000,75 C 875,50 785,45 735,46 Z;
                M 735,58 C 610,80 525,165 498,270 C 482,330 528,390 546,470 C 554,520 544,550 540,562.5 L 1000,562.5 L 1000,85 C 885,60 795,55 735,58 Z;
                M 735,52 C 600,75 515,160 490,260 C 475,320 520,380 540,460 C 548,510 540,545 535,562.5 L 1000,562.5 L 1000,80 C 880,55 790,50 735,52 Z
              "
            />
          </path>
        </g>

        {/* 3. LAYER 3 (MIDDLE-FRONT): GIANT WARM GOLDEN YELLOW DOME (#fcbb0b) */}
        <g
          className="anim-yellow-dome transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * 0.75}px, ${mouseOffset.y * 0.75}px)`,
          }}
        >
          <path
            fill="#fcbb0b"
            d="M 735,94 C 630,120 560,210 535,330 C 525,390 540,460 545,510 C 548,535 545,550 540,562.5 L 1000,562.5 L 1000,150 C 910,105 820,90 735,94 Z"
          >
            <animate
              attributeName="d"
              dur="8.2s"
              repeatCount="indefinite"
              values="
                M 735,94 C 630,120 560,210 535,330 C 525,390 540,460 545,510 C 548,535 545,550 540,562.5 L 1000,562.5 L 1000,150 C 910,105 820,90 735,94 Z;
                M 735,88 C 620,115 550,200 525,320 C 515,380 532,450 538,500 C 542,525 540,545 534,562.5 L 1000,562.5 L 1000,140 C 900,100 810,85 735,88 Z;
                M 735,100 C 640,125 570,220 545,340 C 535,400 548,470 552,520 C 554,545 550,555 546,562.5 L 1000,562.5 L 1000,160 C 920,110 830,95 735,100 Z;
                M 735,94 C 630,120 560,210 535,330 C 525,390 540,460 545,510 C 548,535 545,550 540,562.5 L 1000,562.5 L 1000,150 C 910,105 820,90 735,94 Z
              "
            />
          </path>
        </g>

        {/* 4. LAYER 4 (FRONT TOP): EMERALD GREEN BOBBING OVAL (#04b12e) */}
        <g
          className="anim-emerald-oval transition-transform duration-500 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * 1.15}px, ${mouseOffset.y * 1.15}px)`,
          }}
        >
          <ellipse cx="735" cy="48" rx="36" ry="46" fill="#04b12e">
            <animate
              attributeName="cy"
              dur="6s"
              repeatCount="indefinite"
              values="48; 36; 48"
              keyTimes="0; 0.5; 1"
              calcMode="spline"
              keySplines="0.42 0 0.58 1; 0.42 0 0.58 1"
            />
            <animate
              attributeName="ry"
              dur="6s"
              repeatCount="indefinite"
              values="46; 49; 46"
              keyTimes="0; 0.5; 1"
              calcMode="spline"
              keySplines="0.42 0 0.58 1; 0.42 0 0.58 1"
            />
            <animate
              attributeName="rx"
              dur="6s"
              repeatCount="indefinite"
              values="36; 34; 36"
              keyTimes="0; 0.5; 1"
              calcMode="spline"
              keySplines="0.42 0 0.58 1; 0.42 0 0.58 1"
            />
          </ellipse>
        </g>
      </svg>
    </div>
  );
};

export default AboutBlobsVisual;
