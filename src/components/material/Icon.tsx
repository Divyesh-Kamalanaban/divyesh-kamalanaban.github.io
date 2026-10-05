import React from 'react';

export interface IconProps {
  name: string;
  filled?: boolean;
  size?: number | string;
  className?: string;
  ariaHidden?: boolean;
  ariaLabel?: string;
}

export const Icon: React.FC<IconProps> = ({
  name,
  filled = false,
  size = 24,
  className = '',
  ariaHidden = true,
  ariaLabel,
}) => {
  const style: React.CSSProperties = {
    fontSize: typeof size === 'number' ? `${size}px` : size,
    width: typeof size === 'number' ? `${size}px` : size,
    height: typeof size === 'number' ? `${size}px` : size,
  };

  return (
    <span
      className={`material-symbols-rounded ${filled ? 'filled' : ''} ${className}`}
      style={style}
      aria-hidden={ariaHidden && !ariaLabel}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
    >
      {name}
    </span>
  );
};

export default Icon;
