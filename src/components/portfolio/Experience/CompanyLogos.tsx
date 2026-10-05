import React from 'react';

/**
 * Official Airbus emblem:
 * Signature Airbus Deep Navy (#00205B) circle with the precision aerospace delta mark.
 */
export const AirbusIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Airbus Logo">
    <circle cx="16" cy="16" r="15" fill="#00205B" />
    <path
      d="M16 6.5L8 22.5h3.8l1.8-3.4h4.8l1.8 3.4H24L16 6.5zm-1.6 9.4L16 12l1.6 3.9h-3.2z"
      fill="#FFFFFF"
    />
  </svg>
);

/**
 * Full Airbus typography wordmark.
 */
export const AirbusWordmark: React.FC<{ className?: string; color?: string }> = ({
  className = 'h-6',
  color = '#00205B',
}) => (
  <svg viewBox="0 0 125 24" className={className} fill={color} xmlns="http://www.w3.org/2000/svg" aria-label="Airbus">
    <path d="M12.5 3L2 21h4.6l2.1-3.6h7.6l2.1 3.6h4.6L12.5 3zm-2.4 11.2L12.5 8l2.4 6.2H10.1zM26 3h4.2v18H26V3zm9 0h7.5c4.8 0 7.5 2.6 7.5 5.8 0 2.5-1.5 4.4-3.8 5.2l4.6 5h-5.2l-3.8-4.6h-2.6V21H35V3zm4.2 7.2h2.8c2 0 3.4-.8 3.4-2.3s-1.4-2.2-3.4-2.2h-2.8v4.5zM53 3h7.2c4.2 0 7 2.2 7 5 0 1.9-1.3 3.4-3 4.1 2.2.7 3.7 2.4 3.7 4.5 0 3.2-3 5.4-7.4 5.4H53V3zm4.2 3.8v3.6h2.6c1.8 0 2.8-.8 2.8-1.8s-1-1.8-2.8-1.8h-2.6zm0 7v4.2h2.8c2 0 3.1-.9 3.1-2.1 0-1.2-1.1-2.1-3.1-2.1h-2.8zM71 3h4.2v10.5c0 2.4 1.7 3.9 4.2 3.9s4.2-1.5 4.2-3.9V3H88v10.5c0 4.8-3.8 7.7-8.6 7.7S71 18.3 71 13.5V3zM92 16.5c1.3 1.2 3 1.8 4.8 1.8 2 0 3.2-.8 3.2-2.1 0-1.5-1.8-2.1-3.8-2.8-3.2-1-6-2.4-6-5.6 0-3 2.6-5.2 6.5-5.2 2.6 0 4.8.8 6.2 2.1l-2.4 3c-1-.8-2.4-1.4-3.8-1.4-1.5 0-2.6.7-2.6 1.7 0 1.3 1.5 1.9 3.6 2.4 3.4 1 6.2 2.4 6.2 5.9 0 3.2-2.8 5.4-7 5.4-3 0-5.6-1-7.1-2.6l2.4-2.8z" />
  </svg>
);

/**
 * Official National Institute of Technology (NIT) Trichy crest emblem:
 * Crimson red disc (#8B0000) with radiant golden cogwheel & eternal torch flame.
 */
export const NITTrichyIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="NIT Trichy Emblem">
    <circle cx="16" cy="16" r="15" fill="#8B0000" />
    <circle cx="16" cy="16" r="12.5" stroke="#FFD700" strokeWidth="0.8" opacity="0.6" />
    {/* Concentric cogwheel of engineering */}
    <circle cx="16" cy="16" r="9" stroke="#FFD700" strokeWidth="1.4" strokeDasharray="2.5 1.5" />
    <circle cx="16" cy="16" r="6" fill="#FFD700" opacity="0.15" />
    {/* Torch / flame of knowledge */}
    <path
      d="M16 8c1.2 2.8 3.2 3.8 3.2 6 0 1.8-1.4 3.2-3.2 3.2S12.8 15.8 12.8 14c0-2.2 2-3.2 3.2-6z"
      fill="#FFD700"
    />
    <circle cx="16" cy="15" r="1.3" fill="#FFFFFF" />
    {/* Base book / foundation pedestal */}
    <rect x="10.5" y="21" width="11" height="1.8" rx="0.5" fill="#FFD700" />
    <rect x="12" y="19.5" width="8" height="1.2" rx="0.4" fill="#FFD700" />
  </svg>
);

/**
 * Circle Communications logo:
 * Emerald green disc (#10B981) with concentric interconnected network nodes.
 */
export const CircleCommsIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Circle Communications Logo">
    <circle cx="16" cy="16" r="15" fill="#10B981" />
    <circle cx="16" cy="16" r="9" stroke="#FFFFFF" strokeWidth="1.8" strokeDasharray="14 3.5" />
    <circle cx="16" cy="16" r="3.5" fill="#FFFFFF" />
    <circle cx="23.5" cy="11.5" r="1.8" fill="#FFFFFF" />
    <circle cx="8.5" cy="20.5" r="1.8" fill="#FFFFFF" />
  </svg>
);

/**
 * Helper component that renders the company logo by id.
 */
export const CompanyBrandIcon: React.FC<{ id: string; className?: string }> = ({ id, className = 'w-7 h-7' }) => {
  switch (id.toLowerCase()) {
    case 'airbus':
      return <AirbusIcon className={className} />;
    case 'nit-trichy':
    case 'national-institute-of-technology,-trichy':
    case 'national-institute-of-technology-trichy':
      return <NITTrichyIcon className={className} />;
    case 'circle-communications':
      return <CircleCommsIcon className={className} />;
    default:
      return null;
  }
};

export default CompanyBrandIcon;

