import React from 'react';

export interface DividerProps {
  className?: string;
  inset?: boolean;
}

export const Divider: React.FC<DividerProps> = ({ className = '', inset = false }) => {
  return (
    <hr
      className={`
        border-none h-[1px] bg-[var(--md-sys-color-outline-variant)]/40 my-4
        ${inset ? 'mx-4' : 'w-full'}
        ${className}
      `.trim()}
    />
  );
};

export default Divider;
