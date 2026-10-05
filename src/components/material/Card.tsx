import React from 'react';
import { Link } from 'react-router-dom';

export type CardVariant = 'elevated' | 'filled' | 'outlined';

export interface CardProps {
  variant?: CardVariant;
  interactive?: boolean;
  to?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement | HTMLAnchorElement>) => void;
  className?: string;
  children: React.ReactNode;
  id?: string;
  role?: string;
  tabIndex?: number;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement | HTMLAnchorElement>) => void;
}

export const Card: React.FC<CardProps> = ({
  variant = 'filled',
  interactive = false,
  to,
  onClick,
  className = '',
  children,
  id,
  role,
  tabIndex,
  onKeyDown,
}) => {
  const isClickable = interactive || Boolean(to) || Boolean(onClick);

  const variantStyles: Record<CardVariant, string> = {
    elevated: `
      bg-[var(--md-sys-color-surface-container-low)]
      text-[var(--md-sys-color-on-surface)]
      shadow-[var(--md-sys-elevation-level-1)]
      ${isClickable ? 'hover:shadow-[var(--md-sys-elevation-level-2)] hover:bg-[var(--md-sys-color-surface-container)] cursor-pointer' : ''}
    `,
    filled: `
      bg-[#ece7f0]
      text-[var(--md-sys-color-on-surface)]
      border-0
      ${isClickable ? 'hover:bg-[#e2dce8] hover:shadow-xs cursor-pointer' : ''}
    `,
    outlined: `
      bg-[#ece7f0]
      text-[var(--md-sys-color-on-surface)]
      border-0
      ${isClickable ? 'hover:bg-[#e2dce8] hover:shadow-xs cursor-pointer' : ''}
    `,
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement | HTMLAnchorElement>) => {
    if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick?.(e as unknown as React.MouseEvent<HTMLDivElement>);
    }
    onKeyDown?.(e);
  };

  const baseClasses = `
    rounded-2xl transition-all duration-200 overflow-hidden no-underline
    ${isClickable ? 'm3-state-layer focus-visible:outline-2 focus-visible:outline-[var(--md-sys-color-primary)]' : ''}
    ${variantStyles[variant]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  if (to) {
    return (
      <Link
        to={to}
        id={id}
        className={baseClasses}
        onClick={onClick}
        onKeyDown={handleKeyDown}
      >
        {children}
      </Link>
    );
  }

  return (
    <div
      id={id}
      role={role || (isClickable ? 'button' : undefined)}
      tabIndex={tabIndex !== undefined ? tabIndex : isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={baseClasses}
    >
      {children}
    </div>
  );
};

export default Card;
