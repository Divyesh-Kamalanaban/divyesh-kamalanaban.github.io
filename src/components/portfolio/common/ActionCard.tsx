import React from 'react';
import { Link } from 'react-router-dom';

export interface ActionCardProps {
  id?: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  iconBg?: string;
  iconColor?: string;
  to?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  trailingArrow?: boolean;
  active?: boolean;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  id,
  title,
  subtitle,
  icon,
  iconBg,
  iconColor,
  to,
  onClick,
  className = '',
  trailingArrow = true,
  active = false,
}) => {
  const content = (
    <>
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
        {icon && (
          <div
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-[14px] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
            style={{
              backgroundColor: iconBg || 'transparent',
              color: iconColor || 'inherit',
            }}
          >
            {icon}
          </div>
        )}

        <div className="flex flex-col text-left min-w-0 font-google-sans">
          <span className="font-google-sans text-base sm:text-lg md:text-[18.5px] font-bold text-[#030413] leading-tight tracking-normal group-hover:text-black transition-colors">
            {title}
          </span>
          <span className="font-google-sans text-xs sm:text-sm text-[#554e58] font-normal leading-snug mt-1 line-clamp-2 tracking-normal">
            {subtitle}
          </span>
        </div>
      </div>

      {trailingArrow && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#030413"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#030413] shrink-0 ml-2 group-hover:translate-x-1.5 transition-transform duration-200"
          aria-hidden="true"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      )}
    </>
  );

  const baseClasses = `
    font-google-sans group flex items-center justify-between gap-3.5 sm:gap-4 p-4 sm:p-5
    rounded-[24px] bg-[#f9f1f4] hover:bg-[#ebdbe3] shadow-none
    hover:shadow-xs hover:-translate-y-0.5 active:translate-y-0
    transition-all duration-200 no-underline cursor-pointer select-none border-0 text-left w-full
    ${active ? 'bg-[#ebdbe3] ring-2 ring-[#030413]/10' : ''}
    ${className}
  `.trim();

  if (to) {
    return (
      <Link id={id} to={to} onClick={onClick} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <div id={id} onClick={onClick} className={baseClasses} role="button" tabIndex={0}>
      {content}
    </div>
  );
};

export default ActionCard;
