import React, { useEffect } from 'react';
import IconButton from './IconButton';

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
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
      className="fixed inset-0 z-50 flex items-end justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-2xl bg-[var(--md-sys-color-surface-container-low)] text-[var(--md-sys-color-on-surface)] rounded-t-3xl shadow-[var(--md-sys-elevation-level-3)] z-10 p-6 max-h-[85vh] overflow-y-auto border-t border-[var(--md-sys-color-outline-variant)]/30 animate-fade-in-up">
        <div className="w-8 h-1 rounded-full bg-[var(--md-sys-color-on-surface-variant)]/40 mx-auto mb-4" />

        <div className="flex items-center justify-between mb-4">
          {title && (
            <h3 className="typescale-headline-small text-[var(--md-sys-color-on-surface)] font-medium">
              {title}
            </h3>
          )}
          <IconButton icon="close" ariaLabel="Close sheet" onClick={onClose} />
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
};

export default BottomSheet;
