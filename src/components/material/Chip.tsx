import React from 'react';
import Icon from './Icon';

export type ChipVariant = 'assist' | 'filter' | 'suggestion' | 'input';

export interface ChipProps {
  label: string;
  variant?: ChipVariant;
  selected?: boolean;
  leadingIcon?: string;
  trailingIcon?: string;
  onRemove?: () => void;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'assist',
  selected = false,
  leadingIcon,
  trailingIcon,
  onRemove,
  onClick,
  disabled = false,
  className = '',
}) => {
  const isInteractive = Boolean(onClick || onRemove || variant === 'filter');

  const baseClasses = `
    inline-flex items-center gap-2 h-8 px-3 rounded-lg text-xs font-medium
    transition-all duration-200 select-none typescale-label-large
    ${disabled ? 'opacity-38 pointer-events-none' : ''}
    ${isInteractive ? 'cursor-pointer m3-state-layer' : ''}
    ${
      selected
        ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] border border-transparent'
        : 'bg-transparent text-[var(--md-sys-color-on-surface)] border border-[var(--md-sys-color-outline-variant)] hover:bg-[var(--md-sys-color-on-surface)]/5'
    }
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <span
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={baseClasses}
    >
      {selected && variant === 'filter' ? (
        <Icon name="check" size={16} />
      ) : leadingIcon ? (
        <Icon name={leadingIcon} size={16} />
      ) : null}

      <span>{label}</span>

      {onRemove ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="rounded-full p-0.5 hover:bg-[var(--md-sys-color-on-surface)]/10"
          aria-label={`Remove ${label}`}
        >
          <Icon name="close" size={14} />
        </button>
      ) : trailingIcon ? (
        <Icon name={trailingIcon} size={16} />
      ) : null}
    </span>
  );
};

export default Chip;
