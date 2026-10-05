import React from 'react';

export interface ProgressIndicatorProps {
  type?: 'circular' | 'linear';
  value?: number;
  size?: number;
  className?: string;
  ariaLabel?: string;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  type = 'circular',
  value,
  size = 36,
  className = '',
  ariaLabel = 'Loading',
}) => {
  const isDeterminate = value !== undefined;

  if (type === 'linear') {
    return (
      <div
        role="progressbar"
        aria-valuenow={isDeterminate ? value : undefined}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
        className={`w-full h-1 bg-[var(--md-sys-color-surface-container-highest)] rounded-full overflow-hidden relative ${className}`}
      >
        {isDeterminate ? (
          <div
            className="h-full bg-[var(--md-sys-color-primary)] transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          />
        ) : (
          <div className="h-full bg-[var(--md-sys-color-primary)] w-1/3 absolute animate-[shimmer_1.5s_infinite_linear]" />
        )}
      </div>
    );
  }

  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = isDeterminate
    ? circumference - (circumference * Math.min(100, Math.max(0, value))) / 100
    : 0;

  return (
    <div
      role="progressbar"
      aria-valuenow={isDeterminate ? value : undefined}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        className={`w-full h-full ${!isDeterminate ? 'animate-spin' : ''}`}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          className="text-[var(--md-sys-color-surface-container-highest)]"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="text-[var(--md-sys-color-primary)] transition-all duration-300"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={isDeterminate ? strokeDashoffset : circumference * 0.75}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
    </div>
  );
};

export default ProgressIndicator;
