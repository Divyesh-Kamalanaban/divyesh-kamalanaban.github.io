import React from 'react';
import Icon from './Icon';

export interface ListItemProps {
  headline: string;
  supportingText?: string;
  overlineText?: string;
  leadingIcon?: string;
  leadingAvatar?: React.ReactNode;
  trailingMeta?: string;
  trailingIcon?: string;
  onClick?: () => void;
  expanded?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export const ListItem: React.FC<ListItemProps> = ({
  headline,
  supportingText,
  overlineText,
  leadingIcon,
  leadingAvatar,
  trailingMeta,
  trailingIcon,
  onClick,
  expanded = false,
  className = '',
  children,
}) => {
  const isInteractive = Boolean(onClick);

  return (
    <div
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={`
        px-4 py-3.5 rounded-xl transition-all duration-200 select-none
        ${isInteractive ? 'cursor-pointer m3-state-layer hover:bg-[var(--md-sys-color-surface-container-high)]/60' : ''}
        ${className}
      `.trim()}
    >
      <div className="flex items-start gap-4">
        {leadingAvatar ? (
          <div className="shrink-0 pt-0.5">{leadingAvatar}</div>
        ) : leadingIcon ? (
          <div className="w-10 h-10 rounded-full bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface-variant)] flex items-center justify-center shrink-0">
            <Icon name={leadingIcon} size={20} />
          </div>
        ) : null}

        <div className="flex-1 min-w-0">
          {overlineText && (
            <div className="typescale-label-small text-[var(--md-sys-color-primary)] font-semibold tracking-wider uppercase mb-0.5">
              {overlineText}
            </div>
          )}
          <div className="typescale-title-medium text-[var(--md-sys-color-on-surface)] font-medium">
            {headline}
          </div>
          {supportingText && (
            <div className="typescale-body-medium text-[var(--md-sys-color-on-surface-variant)] mt-0.5">
              {supportingText}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 pt-1 text-[var(--md-sys-color-on-surface-variant)]">
          {trailingMeta && (
            <span className="typescale-label-small font-medium">{trailingMeta}</span>
          )}
          {trailingIcon && (
            <Icon
              name={trailingIcon}
              size={20}
              className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            />
          )}
        </div>
      </div>

      {expanded && children && (
        <div className="mt-3 pt-3 border-t border-[var(--md-sys-color-outline-variant)]/30 animate-fade-in-up">
          {children}
        </div>
      )}
    </div>
  );
};

export const List: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      {children}
    </div>
  );
};

export default List;
