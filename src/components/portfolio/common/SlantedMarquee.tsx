import React from 'react';
import { MarqueeIcon } from './MarqueeIcons';

export interface MarqueeChipItem {
  name: string;
  color?: string;
}

export interface SlantedMarqueeProps {
  /** Array of skill/tech strings or objects */
  items?: (string | MarqueeChipItem)[];
  /** Angle in degrees (e.g. -1.4 for slant down-left, +1.4 for slant up-left) */
  angle?: number;
  /** Duration of full loop in seconds (default 32) */
  speed?: number;
  /** Whether the marquee scrolls in reverse direction */
  reverse?: boolean;
  /** Color theme variant for the ribbon */
  variant?: 'dark-indigo' | 'lime' | 'surface' | 'charcoal';
  /** Background color of the section ABOVE this marquee (optional) */
  bgTop?: string;
  /** Background color of the section BELOW this marquee (optional) */
  bgBottom?: string;
  /** Optional additional wrapper class name */
  className?: string;
}

// Apt brand colors for Material Design palettes
const BRAND_COLORS: { [key: string]: string } = {
  TENSORFLOW: '#FF6F00',
  PYTORCH: '#EE4C2C',
  LANGCHAIN: '#10B981',
  'LANGCHAIN-AI': '#10B981',
  KERAS: '#D00000',
  TRANSFORMERS: '#FFD21E',
  'HUGGINGFACE/TRANSFORMERS': '#FFD21E',
  'HUGGING FACE': '#FFD21E',
  MLFLOW: '#0194E2',
  'REACT 19': '#61DAFB',
  REACT: '#61DAFB',
  'NEXT.JS': '#FFFFFF',
  'VERCEL/NEXT.JS': '#FFFFFF',
  FASTAPI: '#009688',
  OLLAMA: '#FFFFFF',
  'EDGE AI': '#38BDF8',
  TINYML: '#06B6D4',
  'POST-QUANTUM CRYPTO': '#A855F7',
  'POST-QUANTUM SECURITY': '#A855F7',
  'ESP32-S3': '#E65100',
  FREERTOS: '#22C55E',
  'ONNX RUNTIME': '#005CED',
  'MICROSOFT/ONNXRUNTIME': '#00A4EF',
  'C/C++': '#00599C',
  'C / C++': '#00599C',
  'ZEEK TELEMETRY': '#14B8A6',
  ZEEK: '#14B8A6',
  'AIRBUS TELEMETRY': '#60A5FA',
  'POWER SYSTEMS': '#EAB308',
  PANDAPOWER: '#22C55E',
  PRISMA: '#2D3748',
  LANGGRAPH: '#FF6F61',
  BITSANDBYTES: '#A855F7',
  'ENSEMBLE ML': '#10B981',
  'NIT TRICHY': '#F59E0B',
  'SYSTEMS ARCHITECTURE': '#8B5CF6',
  'GOOGLE CLOUD': '#4285F4',
  OPENAI: '#10A37F',
  'OPENAI/EVALS': '#10A37F',
  AWS: '#FF9900',
  NVIDIA: '#76B900',
  META: '#0081FB',
  'STANFORD ONLINE': '#B11B1B',
  STANFORD: '#B11B1B',
  DOCKER: '#2496ED',
  GITHUB: '#FFFFFF',
  MONGODB: '#13AA52',
  POSTMAN: '#FF6C37',
  FIGMA: '#F24E1E',
  'TECHNICAL RESEARCH': '#38BDF8',
  'MODEL QUANTIZATION': '#A855F7',
  'EDNA GENOMICS': '#10B981',
  'DEEP LEARNING': '#F43F5E',
  'EMBEDDED INTELLIGENCE': '#F97316',
  'SYSTEM BENCHMARKS': '#EAB308',
  'LET’S BUILD TOGETHER': '#C6FA14',
  'AI/ML ENGINEERING': '#38BDF8',
  'FULL-STACK SYSTEMS': '#A855F7',
  'OPEN FOR COLLABORATION': '#F43F5E',
};

export const DEFAULT_MARQUEE_ITEMS: MarqueeChipItem[] = [
  { name: 'TENSORFLOW', color: '#FF6F00' },
  { name: 'LANGCHAIN', color: '#10B981' },
  { name: 'KERAS', color: '#D00000' },
  { name: 'TRANSFORMERS', color: '#FFD21E' },
  { name: 'MLFLOW', color: '#0194E2' },
  { name: 'PYTORCH', color: '#EE4C2C' },
  { name: 'ESP32-S3', color: '#E65100' },
  { name: 'POST-QUANTUM CRYPTO', color: '#A855F7' },
  { name: 'NEXT.JS', color: '#FFFFFF' },
  { name: 'REACT 19', color: '#61DAFB' },
  { name: 'ONNX RUNTIME', color: '#005CED' },
  { name: 'FREERTOS', color: '#22C55E' },
  { name: 'TINYML', color: '#06B6D4' },
  { name: 'DOCKER', color: '#2496ED' },
  { name: 'FASTAPI', color: '#009688' },
];

export const SlantedMarquee: React.FC<SlantedMarqueeProps> = ({
  items = DEFAULT_MARQUEE_ITEMS,
  angle = -1.4,
  speed = 32,
  reverse = false,
  variant = 'dark-indigo',
  bgTop = '#ffffff',
  bgBottom = '#ffffff',
  className = '',
}) => {
  const animName = reverse ? 'marqueeScrollReverse' : 'marqueeScrollForward';

  // Normalize items to { name, color }
  const normalizedItems: MarqueeChipItem[] = items.map((item) => {
    if (typeof item === 'string') {
      const upper = item.toUpperCase();
      const color = BRAND_COLORS[upper] || '#C6FA14';
      return { name: item, color };
    }
    return {
      name: item.name,
      color: item.color || BRAND_COLORS[item.name.toUpperCase()] || '#C6FA14',
    };
  });

  // Color styles based on variant
  const ribbonTheme = {
    'dark-indigo': {
      ribbon: 'bg-[#181a28] text-[#e3e2e6] border-y border-[#c6fa14]/30 shadow-[0_12px_36px_rgba(0,0,0,0.32)]',
      chip: 'bg-[#222538] hover:bg-[#2c3148] border border-white/[0.12] hover:border-[#c6fa14]/50 shadow-xs',
      text: 'text-[#e2e4e9] group-hover:text-white',
      divider: 'text-[#c6fa14]/65',
    },
    lime: {
      ribbon: 'bg-[#d1fb04] text-[#0a0b12] border-y border-black/15 shadow-[0_12px_36px_rgba(0,0,0,0.18)]',
      chip: 'bg-[#0e0f14] hover:bg-[#1b1c24] border border-black/20 text-[#f4f4f7] shadow-xs',
      text: 'text-white',
      divider: 'text-[#0a0b12]/50',
    },
    surface: {
      ribbon: 'bg-[#232738] text-[#f0f2f8] border-y border-white/20 shadow-[0_12px_36px_rgba(0,0,0,0.25)]',
      chip: 'bg-[#181a26] hover:bg-[#2d3248] border border-white/10 shadow-xs',
      text: 'text-[#e5e7eb] group-hover:text-white',
      divider: 'text-white/40',
    },
    charcoal: {
      ribbon: 'bg-[#14151a] text-[#e3e2e6] border-y border-white/[0.14] shadow-[0_12px_36px_rgba(0,0,0,0.28)]',
      chip: 'bg-[#1e2028] hover:bg-[#282a35] border border-white/[0.10] shadow-xs',
      text: 'text-[#e2e4e9] group-hover:text-white',
      divider: 'text-white/30',
    },
  }[variant] || {
    ribbon: 'bg-[#181a28] text-[#e3e2e6] border-y border-[#c6fa14]/30 shadow-[0_12px_36px_rgba(0,0,0,0.32)]',
    chip: 'bg-[#222538] hover:bg-[#2c3148] border border-white/[0.12] shadow-xs',
    text: 'text-[#e2e4e9] group-hover:text-white',
    divider: 'text-[#c6fa14]/65',
  };

  return (
    <div
      className={`relative w-full z-20 select-none pointer-events-none -my-7 sm:-my-8 md:-my-9 ${className}`}
      aria-hidden="true"
    >
      <style>{`
        @keyframes marqueeScrollForward {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeScrollReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
      `}</style>

      {/* Slanted Ribbon that acts as the hard transition seam directly over the boundary */}
      <div
        className={`relative w-[130%] -left-[15%] py-3 sm:py-3.5 md:py-4 flex items-center pointer-events-auto group cursor-default transition-transform duration-300 font-google-sans ${ribbonTheme.ribbon}`}
        style={{
          transform: `rotate(${angle}deg)`,
        }}
      >
        {/* Continuous looping track: 2 identical copies side-by-side */}
        <div
          className="flex w-max shrink-0 items-center will-change-transform group-hover:[animation-play-state:paused]"
          style={{
            animation: `${animName} ${speed}s linear infinite`,
          }}
        >
          {/* Track Copy 1 */}
          <div className="flex shrink-0 items-center">
            {normalizedItems.map((chip, index) => (
              <span key={`chip-1-${index}`} className="inline-flex items-center">
                {/* Material Design 3 Chip Capsule */}
                <span className={`inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4.5 py-1.5 sm:py-2 rounded-full transition-all duration-200 ${ribbonTheme.chip}`}>
                  <MarqueeIcon name={chip.name} color={chip.color} className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 shrink-0" />
                  <span className={`text-xs sm:text-[13px] md:text-sm font-bold tracking-[0.16em] uppercase whitespace-nowrap ${ribbonTheme.text}`}>
                    {chip.name}
                  </span>
                </span>

                {/* Material 3 Divider Dot */}
                <span className={`inline-flex items-center justify-center mx-3 sm:mx-4.5 select-none text-[11px] sm:text-xs font-bold ${ribbonTheme.divider}`}>
                  ✦
                </span>
              </span>
            ))}
          </div>

          {/* Track Copy 2 (Seamless loop duplicate) */}
          <div className="flex shrink-0 items-center">
            {normalizedItems.map((chip, index) => (
              <span key={`chip-2-${index}`} className="inline-flex items-center">
                {/* Material Design 3 Chip Capsule */}
                <span className={`inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4.5 py-1.5 sm:py-2 rounded-full transition-all duration-200 ${ribbonTheme.chip}`}>
                  <MarqueeIcon name={chip.name} color={chip.color} className="w-4 h-4 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 shrink-0" />
                  <span className={`text-xs sm:text-[13px] md:text-sm font-bold tracking-[0.16em] uppercase whitespace-nowrap ${ribbonTheme.text}`}>
                    {chip.name}
                  </span>
                </span>

                {/* Material 3 Divider Dot */}
                <span className={`inline-flex items-center justify-center mx-3 sm:mx-4.5 select-none text-[11px] sm:text-xs font-bold ${ribbonTheme.divider}`}>
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlantedMarquee;
