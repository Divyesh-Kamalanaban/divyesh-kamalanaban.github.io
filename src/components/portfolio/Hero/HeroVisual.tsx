import React, { useEffect, useState } from 'react';

export const HeroVisual: React.FC = () => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      // Gentle parallax factor between -10px and +10px
      const x = ((e.clientX / innerWidth) - 0.5) * 20;
      const y = ((e.clientY / innerHeight) - 0.5) * 20;
      setMouseOffset({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden bg-[#d1fb04]"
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
            @keyframes blob-tl-anim {
              0% { transform: translate(0px, 0px) rotate(0deg); }
              50% { transform: translate(6px, 16px) rotate(1.2deg); }
              100% { transform: translate(0px, 0px) rotate(0deg); }
            }
            @keyframes blob-tr-anim {
              0% { transform: translate(0px, 0px) rotate(0deg); }
              50% { transform: translate(-8px, 18px) rotate(-1.5deg); }
              100% { transform: translate(0px, 0px) rotate(0deg); }
            }
            @keyframes blob-bl-anim {
              0% { transform: translate(0px, 0px) scale(1); }
              50% { transform: translate(5px, -12px) scale(1.03, 1.04); }
              100% { transform: translate(0px, 0px) scale(1); }
            }
            @keyframes blob-br-anim {
              0% { transform: translate(0px, 0px) scale(1); }
              50% { transform: translate(-7px, -14px) scale(1.02, 1.05); }
              100% { transform: translate(0px, 0px) scale(1); }
            }

            .morph-blob-tl {
              animation: blob-tl-anim 8.5s ease-in-out infinite;
              transform-origin: 180px 0px;
            }
            .morph-blob-tr {
              animation: blob-tr-anim 10.5s ease-in-out infinite;
              transform-origin: 875px 0px;
            }
            .morph-blob-bl {
              animation: blob-bl-anim 7.8s ease-in-out infinite;
              transform-origin: 130px 562.5px;
            }
            .morph-blob-br {
              animation: blob-br-anim 9.8s ease-in-out infinite;
              transform-origin: 880px 562.5px;
            }
          `}</style>
        </defs>

        {/* 1. TOP-LEFT HANGING ORGANIC DROPLET */}
        <g
          className="morph-blob-tl transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * 0.6}px, ${mouseOffset.y * 0.6}px)`,
          }}
        >
          <path
            fill="#fea301"
            d="M 56,0 C 70,50 82,120 86,180 C 89,220 95,260 120,285 C 135,300 150,300 165,285 C 190,260 215,220 230,180 C 250,120 270,50 311,0 Z"
          >
            <animate
              attributeName="d"
              dur="7.5s"
              repeatCount="indefinite"
              values="
                M 56,0 C 70,50 82,120 86,180 C 89,220 95,260 120,285 C 135,300 150,300 165,285 C 190,260 215,220 230,180 C 250,120 270,50 311,0 Z;
                M 52,0 C 68,55 80,130 84,200 C 87,245 92,280 125,305 C 142,320 158,318 172,300 C 195,270 218,230 232,190 C 252,125 272,55 315,0 Z;
                M 60,0 C 72,45 85,110 88,160 C 92,205 100,240 118,265 C 132,282 152,285 168,268 C 188,245 210,205 228,165 C 248,115 268,45 308,0 Z;
                M 56,0 C 70,50 82,120 86,180 C 89,220 95,260 120,285 C 135,300 150,300 165,285 C 190,260 215,220 230,180 C 250,120 270,50 311,0 Z
              "
            />
          </path>
        </g>

        {/* 2. TOP-RIGHT HANGING ORGANIC DROPLET */}
        <g
          className="morph-blob-tr transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * -0.5}px, ${mouseOffset.y * 0.7}px)`,
          }}
        >
          <path
            fill="#fea301"
            d="M 766,0 C 780,60 795,140 808,200 C 818,250 835,295 865,310 C 885,320 905,315 920,295 C 945,260 958,190 962,120 C 965,60 970,20 986,0 Z"
          >
            <animate
              attributeName="d"
              dur="9.2s"
              repeatCount="indefinite"
              values="
                M 766,0 C 780,60 795,140 808,200 C 818,250 835,295 865,310 C 885,320 905,315 920,295 C 945,260 958,190 962,120 C 965,60 970,20 986,0 Z;
                M 762,0 C 778,65 792,150 805,215 C 815,265 832,315 862,330 C 882,340 902,335 918,315 C 942,275 956,200 962,125 C 966,65 972,25 990,0 Z;
                M 770,0 C 782,55 798,130 812,185 C 822,235 838,275 868,290 C 888,300 908,295 922,275 C 948,245 960,180 964,115 C 966,55 970,15 982,0 Z;
                M 766,0 C 780,60 795,140 808,200 C 818,250 835,295 865,310 C 885,320 905,315 920,295 C 945,260 958,190 962,120 C 965,60 970,20 986,0 Z
              "
            />
          </path>
        </g>

        {/* 3. BOTTOM-LEFT ORGANIC MOUND */}
        <g
          className="morph-blob-bl transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * 0.4}px, ${mouseOffset.y * -0.5}px)`,
          }}
        >
          <path
            fill="#fea301"
            d="M 0,563 L 0,520 C 25,485 65,455 125,455 C 180,455 220,490 255,563 Z"
          >
            <animate
              attributeName="d"
              dur="8.2s"
              repeatCount="indefinite"
              values="
                M 0,563 L 0,520 C 25,485 65,455 125,455 C 180,455 220,490 255,563 Z;
                M 0,563 L 0,505 C 30,470 70,440 135,440 C 190,440 228,480 262,563 Z;
                M 0,563 L 0,530 C 20,498 60,468 120,468 C 172,468 212,500 248,563 Z;
                M 0,563 L 0,520 C 25,485 65,455 125,455 C 180,455 220,490 255,563 Z
              "
            />
          </path>
        </g>

        {/* 4. BOTTOM-RIGHT ORGANIC MOUND */}
        <g
          className="morph-blob-br transition-transform duration-700 ease-out"
          style={{
            transform: `translate(${mouseOffset.x * -0.4}px, ${mouseOffset.y * -0.6}px)`,
          }}
        >
          <path
            fill="#fea301"
            d="M 760,563 C 790,490 830,455 895,455 C 950,455 985,490 1000,525 L 1000,563 Z"
          >
            <animate
              attributeName="d"
              dur="9.6s"
              repeatCount="indefinite"
              values="
                M 760,563 C 790,490 830,455 895,455 C 950,455 985,490 1000,525 L 1000,563 Z;
                M 750,563 C 782,475 825,440 890,440 C 945,440 982,475 1000,510 L 1000,563 Z;
                M 768,563 C 796,500 835,468 900,468 C 955,468 988,500 1000,535 L 1000,563 Z;
                M 760,563 C 790,490 830,455 895,455 C 950,455 985,490 1000,525 L 1000,563 Z
              "
            />
          </path>
        </g>
      </svg>
    </div>
  );
};

export default HeroVisual;

