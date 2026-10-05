import React, { useEffect, useRef } from 'react';
import Icon from './Icon';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  maxWidth?: string;
}

export const Dialog: React.FC<DialogProps> = ({
  isOpen,
  onClose,
  title,
  icon,
  children,
  actions,
  maxWidth = 'max-w-md',
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
    >
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className={`
          relative w-full ${maxWidth} bg-[var(--md-sys-color-surface-container-high)]
          text-[var(--md-sys-color-on-surface)] rounded-3xl p-6
          shadow-[var(--md-sys-elevation-level-3)] z-10 transition-all duration-300
          border border-[var(--md-sys-color-outline-variant)]/20
        `.trim()}
      >
        {icon && (
          <div className="flex justify-center mb-4 text-[var(--md-sys-color-secondary)]">
            <Icon name={icon} size={32} />
          </div>
        )}

        <h3
          id="dialog-title"
          className="typescale-headline-small font-normal text-[var(--md-sys-color-on-surface)] mb-4"
        >
          {title}
        </h3>

        <div className="typescale-body-medium text-[var(--md-sys-color-on-surface-variant)] mb-6 max-h-[70vh] overflow-y-auto">
          {children}
        </div>

        {actions && (
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--md-sys-color-outline-variant)]/10">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dialog;
