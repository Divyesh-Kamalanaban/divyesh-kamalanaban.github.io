import React from 'react';

/**
 * SleeQC Banner:
 * Lime/chartreuse background (#ccf800), golden-amber organic blobs (#f9a600),
 * and dark forest/olive green organic hills along the bottom and top (#206605).
 */
export const SleeQCBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full h-full relative overflow-hidden bg-[#cff700] ${className}`}>
      <svg
        viewBox="0 0 380 210"
        className="w-full h-full object-cover select-none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background lime */}
        <rect width="380" height="210" fill="#cff700" />

        {/* Left golden amber organic blob */}
        <path
          d="M 68 35 C 115 30, 142 65, 140 108 C 138 148, 108 178, 62 175 C 18 172, 8 135, 10 95 C 12 55, 30 38, 68 35 Z"
          fill="#faa800"
          className="transition-transform duration-700 ease-out group-hover:scale-105 origin-center"
        />

        {/* Right large golden amber tilted egg blob */}
        <path
          d="M 270 48 C 325 55, 355 95, 350 148 C 345 195, 290 205, 245 198 C 190 188, 185 130, 205 85 C 220 50, 242 45, 270 48 Z"
          fill="#faa800"
          className="transition-transform duration-700 ease-out group-hover:scale-105 origin-center"
        />

        {/* Top-right deep olive accent */}
        <path
          d="M 290 0 C 315 28, 345 38, 380 34 L 380 0 Z"
          fill="#256e07"
        />

        {/* Bottom-left deep forest green mound */}
        <path
          d="M -10 165 C 30 145, 75 160, 95 210 L -10 210 Z"
          fill="#226906"
        />

        {/* Bottom-right deep forest green wave */}
        <path
          d="M 240 210 C 275 180, 318 152, 380 162 L 380 210 Z"
          fill="#226906"
        />
      </svg>
    </div>
  );
};

/**
 * Gridifix Banner:
 * Rich cobalt electric blue (#325dfd) background with a flowing
 * horizontal cyan/aqua water-rippling stream in the center (#54e3f6).
 */
export const GridifixBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full h-full relative overflow-hidden bg-[#325dfd] ${className}`}>
      <svg
        viewBox="0 0 380 210"
        className="w-full h-full object-cover select-none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Cobalt blue background */}
        <rect width="380" height="210" fill="#325dfd" />

        {/* Cyan flowing rippling stream sculpture */}
        <g className="transition-transform duration-700 ease-out group-hover:scale-[1.03] origin-center">
          {/* Unified continuous cyan water-stream path with 3 flowing horizontal tiers */}
          <path
            d="M 180 52 C 160 52, 148 58, 148 66 C 148 74, 160 80, 178 80 C 188 80, 192 84, 192 88 C 192 92, 182 96, 168 96 C 135 96, 115 102, 115 113 C 115 124, 136 130, 175 130 C 190 130, 196 134, 196 140 C 196 145, 185 149, 160 149 C 110 149, 78 158, 78 174 C 78 190, 120 198, 195 198 C 275 198, 315 188, 315 174 C 315 158, 282 149, 235 149 C 205 149, 198 145, 198 140 C 198 134, 208 130, 222 130 C 265 130, 285 124, 285 113 C 285 102, 262 96, 228 96 C 210 96, 202 92, 202 88 C 202 84, 208 80, 218 80 C 235 80, 246 74, 246 66 C 246 58, 232 52, 212 52 Z"
            fill="#56e3f6"
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * Sea-quenced Banner:
 * Center rich emerald green (#008b26), side sky-blue curtains (#96cefa),
 * and a centered bright electric lime green 5-lobed starburst daisy blob (#c7f804).
 */
export const SeaQuencedBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full h-full relative overflow-hidden bg-[#008b26] ${className}`}>
      <svg
        viewBox="0 0 380 210"
        className="w-full h-full object-cover select-none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Deep emerald green central background */}
        <rect width="380" height="210" fill="#008b26" />

        {/* Left sky blue organic drape */}
        <path
          d="M 0 0 L 40 0 C 68 40, 52 100, 32 140 C 18 168, 12 188, 0 210 Z"
          fill="#94cdfa"
        />

        {/* Right sky blue organic drape */}
        <path
          d="M 380 0 L 340 0 C 310 40, 322 110, 345 155 C 362 185, 370 198, 380 210 Z"
          fill="#94cdfa"
        />

        {/* Centered electric lime green starburst flower blob */}
        <g className="transition-transform duration-700 ease-out group-hover:rotate-12 group-hover:scale-105 origin-center">
          <path
            d="M 190 70 
               C 197 52, 215 54, 215 72 
               C 215 84, 224 88, 235 84 
               C 252 78, 262 94, 252 108 
               C 244 118, 246 128, 256 135 
               C 270 145, 260 164, 244 162 
               C 232 160, 224 168, 224 180 
               C 224 198, 204 200, 198 184 
               C 194 172, 184 170, 178 178 
               C 165 192, 148 180, 154 164 
               C 158 152, 152 144, 140 140 
               C 124 134, 128 114, 144 112 
               C 158 110, 164 100, 160 88 
               C 155 72, 172 62, 184 74 
               C 188 78, 190 76, 190 70 Z"
            fill="#c7f804"
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * Tortovoice Banner:
 * Golden amber/orange background (#ffa200) with a connected chain
 * of soft pastel lilac/lavender rounded pebble blobs (#e3baf5).
 */
export const TortovoiceBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full h-full relative overflow-hidden bg-[#ffa200] ${className}`}>
      <svg
        viewBox="0 0 380 210"
        className="w-full h-full object-cover select-none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Golden amber/orange background */}
        <rect width="380" height="210" fill="#ffa200" />

        {/* Left small satellite lilac bubble */}
        <circle cx="48" cy="118" r="14" fill="#e3baf5" />

        {/* Right small satellite lilac bubble */}
        <circle cx="340" cy="120" r="14" fill="#e3baf5" />

        {/* Central connected lilac cloud/cluster */}
        <g className="transition-transform duration-700 ease-out group-hover:scale-105 origin-center">
          <path
            d="M 125 152
               C 95 152, 75 132, 75 108
               C 75 85, 95 68, 122 68
               C 138 68, 152 75, 160 86
               C 170 72, 192 64, 212 64
               C 238 64, 258 82, 260 104
               C 275 98, 298 105, 306 122
               C 316 142, 302 168, 278 172
               C 260 175, 244 165, 235 152
               C 220 168, 192 176, 168 170
               C 150 165, 138 155, 125 152 Z"
            fill="#e3baf5"
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * ZeekSight Banner:
 * Lime sky background (#d0fa0a), two deep olive green hills (#467e06),
 * and a glowing warm deep amber/orange sun orb nestled in the valley (#ff9900).
 */
export const ZeekSightBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full h-full relative overflow-hidden bg-[#d0fa0a] ${className}`}>
      <svg
        viewBox="0 0 380 210"
        className="w-full h-full object-cover select-none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Lime sky */}
        <rect width="380" height="210" fill="#d0fa0a" />

        {/* Glowing warm orange sun orb nestled in the center valley */}
        <circle
          cx="190"
          cy="125"
          r="42"
          fill="#ff9900"
          className="transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-2 origin-center"
        />

        {/* Foreground rolling olive green valley hills */}
        <path
          d="M 0 45
             C 45 45, 95 100, 150 148
             C 172 165, 190 168, 205 166
             C 245 160, 285 105, 335 45
             L 380 45
             L 380 210
             L 0 210
             Z"
          fill="#467e06"
        />
      </svg>
    </div>
  );
};

/**
 * More Projects Banner:
 * Soft powder sky-blue background (#92ccfa) with a flowing undulating
 * horizontal liquid river in electric cobalt blue (#325dfd).
 */
export const MoreProjectsBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`w-full h-full relative overflow-hidden bg-[#92ccfa] ${className}`}>
      <svg
        viewBox="0 0 380 210"
        className="w-full h-full object-cover select-none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Powder sky-blue background */}
        <rect width="380" height="210" fill="#92ccfa" />

        {/* Flowing horizontal electric cobalt blue liquid stream */}
        <g className="transition-transform duration-700 ease-out group-hover:scale-[1.03] origin-center">
          <path
            d="M 60 115
               C 60 98, 85 92, 105 98
               C 132 106, 145 125, 170 128
               C 192 130, 205 110, 225 90
               C 245 70, 275 68, 298 84
               C 325 104, 345 128, 345 145
               C 345 162, 320 172, 290 165
               C 255 158, 238 135, 210 132
               C 188 130, 172 150, 145 165
               C 120 178, 85 172, 68 152
               C 58 140, 60 128, 60 115 Z"
            fill="#325dfd"
          />
        </g>
      </svg>
    </div>
  );
};
