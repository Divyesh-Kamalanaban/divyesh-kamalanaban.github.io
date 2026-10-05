import React, { useState } from 'react';
import { ExperienceItemDetailed } from './experienceData';
import { CompanyBrandIcon } from './CompanyLogos';

export interface ExperienceDashboardMockupProps {
  experience: ExperienceItemDetailed;
}

export const ExperienceDashboardMockup: React.FC<ExperienceDashboardMockupProps> = ({
  experience,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'analysis' | 'documentation'>('overview');
  const { dashboard } = experience;

  return (
    <div
      className="relative w-full max-w-[560px] lg:max-w-[590px] rounded-[28px] bg-white border border-[#eae5ef] shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-5 sm:p-6 transition-all duration-500 ease-out select-none transform lg:perspective-[1200px] lg:rotate-y-[-2deg] lg:rotate-x-[1.5deg] hover:rotate-y-0 hover:rotate-x-0"
    >
      {/* Top Bar: Icon + App Title + Right Tabs */}
      <div className="flex items-center justify-between pb-4 border-b border-[#f2edf6] gap-3">
        {/* Left: App Icon & Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-xs p-1"
            style={{
              backgroundColor: dashboard.appIconBg,
              color: dashboard.appIconColor,
            }}
          >
            <CompanyBrandIcon id={experience.id} className="w-5 h-5" />
          </div>
          <span className="font-google-sans font-bold text-sm sm:text-base text-[#12131a] truncate">
            {dashboard.appTitle}
          </span>
        </div>

        {/* Right: Tabs */}
        <div className="flex items-center gap-3 sm:gap-4 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#2454fc] text-[#2454fc]'
                : 'border-transparent text-[#767180] hover:text-[#181622]'
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('analysis')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'analysis'
                ? 'border-[#2454fc] text-[#2454fc]'
                : 'border-transparent text-[#767180] hover:text-[#181622]'
            }`}
          >
            Analysis
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('documentation')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'documentation'
                ? 'border-[#2454fc] text-[#2454fc]'
                : 'border-transparent text-[#767180] hover:text-[#181622]'
            }`}
          >
            Documentation
          </button>
        </div>
      </div>

      {/* 3 Metric Stat KPI Cards Row */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 my-4">
        {dashboard.stats.map((stat) => (
          <div
            key={stat.label}
            className="p-3 sm:p-3.5 rounded-2xl bg-[#ece7f0] border-0 flex flex-col justify-between"
          >
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: stat.color }} />
              <span className="font-google-sans text-[11px] sm:text-xs text-[#6e6878] font-medium truncate">
                {stat.label}
              </span>
            </div>

            <div>
              <span className="font-google-sans text-xl sm:text-2xl font-bold text-[#0d0e14] leading-tight block">
                {stat.value}
              </span>
              <span
                className={`text-[10.5px] sm:text-[11.5px] font-semibold mt-0.5 inline-block ${
                  stat.trendUp ? 'text-[#16a34a]' : 'text-[#16a34a]'
                }`}
              >
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Middle Split: Telemetry Wave Chart + Key Parameters Legend */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#ece7f0] border-0 my-3">
        {/* Left 2 Cols: Wave Response Chart */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <span className="font-google-sans text-xs sm:text-[13px] font-bold text-[#14151c] mb-2 block">
            {dashboard.chartTitle}
          </span>

          <div className="relative w-full h-28 sm:h-32 flex items-center">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] text-[#938e9d] font-mono select-none">
              <span>1.0</span>
              <span>0.0</span>
              <span>-1.0</span>
            </div>

            {/* SVG Wave Lines */}
            <div className="w-full h-full pl-6 pr-1">
              <svg
                viewBox="0 0 440 110"
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                {/* Horizontal reference grid lines */}
                <line x1="0" y1="20" x2="440" y2="20" stroke="#ede7f2" strokeDasharray="3 3" />
                <line x1="0" y1="55" x2="440" y2="55" stroke="#ede7f2" />
                <line x1="0" y1="90" x2="440" y2="90" stroke="#ede7f2" strokeDasharray="3 3" />

                {/* Data Wave Series */}
                {dashboard.chartSeries.map((series) => (
                  <path
                    key={series.name}
                    d={series.pathD}
                    fill="none"
                    stroke={series.color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* X-axis labels */}
          <div className="flex justify-between pl-6 text-[10px] text-[#938e9d] font-mono mt-1 select-none">
            <span>0s</span>
            <span>2s</span>
            <span>4s</span>
            <span>6s</span>
            <span>8s</span>
            <span>10s</span>
          </div>
        </div>

        {/* Right 1 Col: Key Parameters Legend */}
        <div className="border-t md:border-t-0 md:border-l border-[#ece6f0] pt-3 md:pt-0 md:pl-3.5 flex flex-col justify-center">
          <span className="font-google-sans text-xs sm:text-[13px] font-bold text-[#14151c] mb-2.5 block">
            Key Parameters
          </span>

          <div className="flex flex-col gap-2">
            {dashboard.chartLegend.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-google-sans text-[11px] sm:text-xs text-[#524d5b] leading-tight truncate">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Analysis Logs */}
      <div className="mt-3.5 pt-2">
        <span className="font-google-sans text-xs sm:text-[13px] font-bold text-[#14151c] mb-2.5 block">
          {dashboard.logsTitle}
        </span>

        <div className="flex flex-col gap-1.5">
          {dashboard.logs.map((log) => (
            <div
              key={log.title}
              className="flex items-center justify-between py-1.5 px-2.5 rounded-xl hover:bg-[#f6f2f9] transition-colors text-xs text-[#3b3644]"
            >
              <div className="flex items-center gap-2 min-w-0">
                <svg
                  className="w-3.5 h-3.5 text-[#868091] shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span className="font-google-sans text-xs text-[#2c2834] truncate">
                  {log.title}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-[#8e8998] shrink-0 ml-2">
                {log.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceDashboardMockup;
