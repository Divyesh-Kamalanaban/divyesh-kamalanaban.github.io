import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

export type ButtonVariant = 'filled' | 'filled-tonal' | 'outlined' | 'text' | 'elevated';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: string;
  trailingIcon?: string;
  disabled?: boolean;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'filled',
  size = 'md',
  icon,
  trailingIcon,
  disabled = false,
  to,
  href,
  target,
  rel,
  type = 'button',
  onClick,
  className = '',
  children,
  ariaLabel,
}) => {
  const sizeStyles = {
    sm: 'h-8 px-3 text-xs gap-1.5',
    md: 'h-10 px-6 text-sm gap-2',
    lg: 'h-12 px-7 text-base gap-2.5',
  }[size];

  const variantStyles: Record<ButtonVariant, string> = {
    filled:
      'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] shadow-none hover:shadow-[var(--md-sys-elevation-level-1)] focus-visible:shadow-[var(--md-sys-elevation-level-1)]',
    'filled-tonal':
      'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] shadow-none hover:shadow-[var(--md-sys-elevation-level-1)]',
    outlined:
      'bg-transparent text-[var(--md-sys-color-primary)] border border-[var(--md-sys-color-outline)] hover:bg-[var(--md-sys-color-primary)]/8 focus-visible:bg-[var(--md-sys-color-primary)]/12',
    text:
      'bg-transparent text-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary)]/8 focus-visible:bg-[var(--md-sys-color-primary)]/12 px-3',
    elevated:
      'bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-primary)] shadow-[var(--md-sys-elevation-level-1)] hover:shadow-[var(--md-sys-elevation-level-2)]',
  };

  const baseClasses = `
    inline-flex items-center justify-center font-medium rounded-full cursor-pointer
    transition-all duration-200 select-none no-underline m3-state-layer
    typescale-label-large disabled:opacity-38 disabled:pointer-events-none disabled:shadow-none
    ${sizeStyles}
    ${variantStyles[variant]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const content = (
    <>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      <span>{children}</span>
      {trailingIcon && <Icon name={trailingIcon} size={size === 'sm' ? 16 : 18} />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : rel}
        className={baseClasses}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={baseClasses}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {content}
    </button>
  );
};

export default Button;
