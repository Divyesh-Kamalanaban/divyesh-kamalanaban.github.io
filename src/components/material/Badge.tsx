import React from 'react';

export interface BadgeProps {
  content?: string | number;
  variant?: 'dot' | 'label';
  color?: 'error' | 'primary' | 'secondary' | 'tertiary';
  className?: string;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  content,
  variant = 'label',
  color = 'error',
  className = '',
  children,
}) => {
  const colorStyles = {
    error: 'bg-[var(--md-sys-color-error)] text-[var(--md-sys-color-on-error)]',
    primary: 'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]',
    secondary: 'bg-[var(--md-sys-color-secondary)] text-[var(--md-sys-color-on-secondary)]',
    tertiary: 'bg-[var(--md-sys-color-tertiary)] text-[var(--md-sys-color-on-tertiary)]',
  }[color];

  const badgeElement =
    variant === 'dot' ? (
      <span
        className={`w-2 h-2 rounded-full inline-block ${colorStyles} ${className}`}
        aria-hidden="true"
      />
    ) : (
      <span
        className={`h-4 min-w-4 px-1 rounded-full text-[10px] font-medium leading-none inline-flex items-center justify-center ${colorStyles} ${className}`}
      >
        {content}
      </span>
    );

  if (!children) return badgeElement;

  return (
    <div className="relative inline-flex items-center">
      {children}
      <span className="absolute -top-1 -right-1.5 flex items-center justify-center">
        {badgeElement}
      </span>
    </div>
  );
};

export default Badge;
