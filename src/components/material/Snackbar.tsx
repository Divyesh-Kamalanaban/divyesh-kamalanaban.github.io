import React, { useEffect } from 'react';
import Icon from './Icon';

export interface SnackbarProps {
  isOpen: boolean;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onClose: () => void;
  autoHideDuration?: number;
}

export const Snackbar: React.FC<SnackbarProps> = ({
  isOpen,
  message,
  actionLabel,
  onAction,
  onClose,
  autoHideDuration = 5000,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      onClose();
    }, autoHideDuration);
    return () => clearTimeout(timer);
  }, [isOpen, autoHideDuration, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-50 min-w-[280px] max-w-[560px] flex items-center justify-between gap-4 px-4 py-3 rounded-lg bg-[var(--md-sys-color-inverse-surface)] text-[var(--md-sys-color-inverse-on-surface)] shadow-[var(--md-sys-elevation-level-3)] animate-fade-in-up"
    >
      <span className="typescale-body-medium">{message}</span>

      <div className="flex items-center gap-2 shrink-0">
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            className="typescale-label-large font-semibold text-[var(--md-sys-color-inverse-primary)] hover:opacity-80 px-2 py-1 rounded"
          >
            {actionLabel}
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          className="text-[var(--md-sys-color-inverse-on-surface)]/70 hover:text-[var(--md-sys-color-inverse-on-surface)] p-1 rounded-full"
          aria-label="Dismiss notification"
        >
          <Icon name="close" size={18} />
        </button>
      </div>
    </div>
  );
};

export default Snackbar;
