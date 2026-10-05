import React from 'react';
import Icon from './Icon';

export type IconButtonVariant = 'standard' | 'filled' | 'filled-tonal' | 'outlined';
export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps {
  icon: string;
  selectedIcon?: string;
  selected?: boolean;
  filledIcon?: boolean;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  ariaLabel: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  className?: string;
  href?: string;
  target?: string;
  to?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  selectedIcon,
  selected = false,
  filledIcon = false,
  variant = 'standard',
  size = 'md',
  disabled = false,
  ariaLabel,
  onClick,
  className = '',
  href,
  target,
}) => {
  const currentIcon = selected && selectedIcon ? selectedIcon : icon;

  const sizeStyles = {
    sm: 'w-8 h-8 min-w-8',
    md: 'w-10 h-10 min-w-10',
    lg: 'w-12 h-12 min-w-12',
  }[size];

  const iconSizes = {
    sm: 18,
    md: 22,
    lg: 26,
  }[size];

  const variantStyles: Record<IconButtonVariant, string> = {
    standard: selected
      ? 'bg-transparent text-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary)]/8'
      : 'bg-transparent text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-on-surface-variant)]/8 hover:text-[var(--md-sys-color-on-surface)]',
    filled: selected
      ? 'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]'
      : 'bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-primary)]',
    'filled-tonal': selected
      ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
      : 'bg-[var(--md-sys-color-surface-container-high)] text-[var(--md-sys-color-on-surface-variant)]',
    outlined: selected
      ? 'bg-[var(--md-sys-color-inverse-surface)] text-[var(--md-sys-color-inverse-on-surface)] border border-transparent'
      : 'bg-transparent text-[var(--md-sys-color-on-surface-variant)] border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-on-surface-variant)]/8',
  };

  const baseClasses = `
    inline-flex items-center justify-center rounded-full cursor-pointer
    transition-all duration-200 select-none m3-state-layer
    disabled:opacity-38 disabled:pointer-events-none
    ${sizeStyles}
    ${variantStyles[variant]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={baseClasses}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        <Icon name={currentIcon} filled={filledIcon || selected} size={iconSizes} />
      </a>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      className={baseClasses}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      <Icon name={currentIcon} filled={filledIcon || selected} size={iconSizes} />
    </button>
  );
};

export default IconButton;
