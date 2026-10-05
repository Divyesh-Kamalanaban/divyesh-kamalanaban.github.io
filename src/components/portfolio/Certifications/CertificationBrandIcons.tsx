import React from 'react';
import { CertificationItem } from '../../../data/certificationsData';

export const CertificationBrandIcon: React.FC<{
  type: CertificationItem['iconType'];
  className?: string;
}> = ({ type, className = 'w-8 h-8 sm:w-9 sm:h-9' }) => {
  switch (type) {
    case 'google-cloud':
      return (
        <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M38.5 25.5C38.5 25.1 38.4 24.6 38.3 24.2C37.3 19.3 33.1 15.6 28 15.6C26.5 15.6 25 16 23.8 16.7C22.2 13.9 19.1 12 15.5 12C10.3 12 6 16.3 6 21.5C6 22.3 6.1 23.1 6.3 23.9C3.8 25.5 2 28.3 2 31.5C2 36.2 5.8 40 10.5 40H37.5C41.6 40 45 36.6 45 32.5C45 28.7 42.1 25.7 38.5 25.5Z"
            fill="none"
          />
          <path
            d="M28 15.6C33.1 15.6 37.3 19.3 38.3 24.2C38.4 24.6 38.5 25.1 38.5 25.5C42.1 25.7 45 28.7 45 32.5C45 36.6 41.6 40 37.5 40H30V27L28 15.6Z"
            fill="#4285F4"
          />
          <path
            d="M37.5 40H24V31L30 27L37.5 40Z"
            fill="#34A853"
          />
          <path
            d="M10.5 40C5.8 40 2 36.2 2 31.5C2 28.3 3.8 25.5 6.3 23.9L16 26L24 40H10.5Z"
            fill="#FBBC05"
          />
          <path
            d="M6.3 23.9C6.1 23.1 6 22.3 6 21.5C6 16.3 10.3 12 15.5 12C19.1 12 22.2 13.9 23.8 16.7C25 16 26.5 15.6 28 15.6L30 27L16 26L6.3 23.9Z"
            fill="#EA4335"
          />
          <path
            d="M26 21C29.3 21 32 23.7 32 27C32 30.3 29.3 33 26 33H16C13.8 33 12 31.2 12 29C12 26.9 13.5 25.2 15.5 25C15.7 22.8 17.5 21 19.8 21C20.5 21 21.2 21.2 21.8 21.5C22.8 21.2 24.3 21 26 21Z"
            fill="#ffffff"
          />
        </svg>
      );

    case 'openai':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#111827" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19.7 14.5a4.2 4.2 0 0 0 .4-2.8 4.3 4.3 0 0 0-2.3-3.1l-.8-.4V6.7a4.2 4.2 0 0 0-2.5-3.8 4.3 4.3 0 0 0-3.6.4L9.1 4.3l-.8.5a4.2 4.2 0 0 0-2 2.6 4.3 4.3 0 0 0 .5 3.6l.8 1.4-1.2.7a4.2 4.2 0 0 0-1.8 3.5 4.3 4.3 0 0 0 2 3.3l1.8 1 .8.4v1.5a4.2 4.2 0 0 0 2.5 3.8 4.3 4.3 0 0 0 3.6-.4l1.8-1 .8-.5a4.2 4.2 0 0 0 2-2.6 4.3 4.3 0 0 0-.5-3.6l-.8-1.4 1.2-.7a4.2 4.2 0 0 0 1.8-3.5z" />
          <path d="M10.8 14.5l-3.3-1.9a1.7 1.7 0 0 1-.8-1.5 1.7 1.7 0 0 1 .8-1.5l3.3-1.9a1.7 1.7 0 0 1 1.7 0l3.3 1.9a1.7 1.7 0 0 1 .8 1.5 1.7 1.7 0 0 1-.8 1.5l-3.3 1.9a1.7 1.7 0 0 1-1.7 0z" />
        </svg>
      );

    case 'aws':
      return (
        <svg viewBox="0 0 48 30" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <text
            x="24"
            y="17"
            textAnchor="middle"
            fill="#232f3e"
            fontSize="18"
            fontWeight="bold"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-0.5px"
          >
            aws
          </text>
          <path
            d="M8 22C16 28 32 28 40 22"
            stroke="#ff9900"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M38.5 19.5L42 22.5L37.5 25"
            fill="#ff9900"
          />
        </svg>
      );

    case 'nvidia':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 4C9.4 4 4 9.4 4 16c0 6.6 5.4 12 12 12s12-5.4 12-12c0-6.6-5.4-12-12-12zm-3.5 17.5c-3 0-5.5-2.5-5.5-5.5s2.5-5.5 5.5-5.5c2.4 0 4.4 1.6 5.2 3.8h-3c-.5-.9-1.3-1.5-2.2-1.5-1.5 0-2.8 1.4-2.8 3.2 0 1.8 1.2 3.2 2.8 3.2 1 0 1.8-.6 2.2-1.5h3c-.8 2.2-2.8 3.8-5.2 3.8zm7.5 0c-1.5 0-2.8-.8-3.5-2v-7h2.8v7c0 .6.4 1 1 1s1-.4 1-1v-7h2.8v7c-.3 1.2-1.8 2-3.1 2z"
            fill="#76B900"
          />
          <path
            d="M16 6.5C10.8 6.5 6.5 10.8 6.5 16S10.8 25.5 16 25.5 25.5 21.2 25.5 16 21.2 6.5 16 6.5zm0 15.5c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"
            fill="#76B900"
          />
        </svg>
      );

    case 'meta':
      return (
        <svg viewBox="0 0 36 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M27.5 3C24.4 3 21.8 4.7 19.9 7.4C18.2 5 15.7 3.5 12.8 3.5C7.9 3.5 4 7.4 4 12.2C4 17.1 7.9 21 12.8 21C15.9 21 18.5 19.3 20.4 16.6C22.1 19 24.6 20.5 27.5 20.5C32.4 20.5 36.3 16.6 36.3 11.8C36.3 6.9 32.4 3 27.5 3ZM12.8 17.5C9.8 17.5 7.4 15.1 7.4 12.2C7.4 9.2 9.8 6.8 12.8 6.8C15.3 6.8 17.4 8.5 18.1 10.8C18.2 11.2 18.2 11.7 18.2 12.2C18.2 12.7 18.2 13.1 18.1 13.5C17.4 15.8 15.3 17.5 12.8 17.5ZM27.5 17.2C25 17.2 22.9 15.5 22.2 13.2C22.1 12.8 22.1 12.3 22.1 11.8C22.1 11.3 22.1 10.9 22.2 10.5C22.9 8.2 25 6.5 27.5 6.5C30.5 6.5 32.9 8.9 32.9 11.8C32.9 14.8 30.5 17.2 27.5 17.2Z"
            fill="#0081FB"
          />
        </svg>
      );

    case 'stanford':
      return (
        <svg viewBox="0 0 32 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M7 6H25V13H15V16H25V29H7V22H17V19H7V6Z"
            fill="#8C1515"
          />
          <path
            d="M16 2L19.5 8H17.5L20.5 14H18.5L21.5 20H18L22 26H17.5V33H14.5V26H10L14 20H13.5L16.5 14H14.5L17.5 8H15.5L16 2Z"
            fill="#00502F"
            stroke="#ffffff"
            strokeWidth="0.8"
          />
        </svg>
      );

    case 'huggingface':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="15" fill="#FFD21E" />
          <path d="M12 13C12.5 11.5 14.5 11.5 15 13" stroke="#5C3400" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M21 13C21.5 11.5 23.5 11.5 24 13" stroke="#5C3400" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M12.5 19C14 23 22 23 23.5 19" stroke="#5C3400" strokeWidth="2.2" strokeLinecap="round" fill="#FFFFFF" />
          <circle cx="10" cy="18" r="2.5" fill="#FF8A8A" opacity="0.8" />
          <circle cx="26" cy="18" r="2.5" fill="#FF8A8A" opacity="0.8" />
          <path
            d="M6 25C7.5 22 10.5 23 12 25C12.8 26 12 27.5 11 28C9.5 28.5 7 28 6 25Z"
            fill="#FFAA00"
            stroke="#5C3400"
            strokeWidth="1"
          />
          <path
            d="M30 25C28.5 22 25.5 23 24 25C23.2 26 24 27.5 25 28C26.5 28.5 29 28 30 25Z"
            fill="#FFAA00"
            stroke="#5C3400"
            strokeWidth="1"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg viewBox="0 0 40 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="8" width="4" height="4" rx="0.5" fill="#1D63ED" />
          <rect x="15" y="8" width="4" height="4" rx="0.5" fill="#1D63ED" />
          <rect x="20" y="8" width="4" height="4" rx="0.5" fill="#1D63ED" />
          <rect x="15" y="3" width="4" height="4" rx="0.5" fill="#1D63ED" />
          <rect x="20" y="3" width="4" height="4" rx="0.5" fill="#1D63ED" />
          <rect x="25" y="8" width="4" height="4" rx="0.5" fill="#1D63ED" />
          <rect x="5" y="8" width="4" height="4" rx="0.5" fill="#1D63ED" />
          <path
            d="M36 14C34.5 14 33.2 14.8 32.5 16C29.5 15.5 25 15.5 21 16H2C1.5 20 4.5 26 13 26C23 26 29 22 34 18C36.5 18 38 16 38 14C37.5 14 36.8 14 36 14Z"
            fill="#1D63ED"
          />
          <circle cx="28.5" cy="18" r="0.8" fill="#ffffff" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="#18181b">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 2C12 2 5 7.5 5 16.5C5 23 9.5 28 12 30C14.5 28 19 23 19 16.5C19 7.5 12 2 12 2Z"
            fill="#13AA52"
          />
          <path
            d="M12 2C12 2 11.8 7 11.8 16C11.8 24.5 12 30 12 30C12 30 19 23 19 16.5C19 7.5 12 2 12 2Z"
            fill="#119246"
          />
          <path
            d="M11.8 17.5L11.5 28.5L12 30L12.5 28.5L12.2 17.5H11.8Z"
            fill="#FFFFFF"
            opacity="0.3"
          />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 24 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="12" height="12" rx="6" fill="#F24E1E" />
          <rect x="12" y="0" width="12" height="12" rx="6" fill="#FF7262" />
          <rect x="0" y="12" width="12" height="12" rx="6" fill="#A259FF" />
          <circle cx="18" cy="18" r="6" fill="#1ABCFE" />
          <path
            d="M0 24C0 27.3 2.7 30 6 30C9.3 30 12 27.3 12 24V24H0Z"
            fill="#0ACF83"
          />
        </svg>
      );

    case 'postman':
      return (
        <svg viewBox="0 0 36 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="16" fill="#FF6C37" />
          <path
            d="M26 12L20.5 17.5L19 16L24.5 10.5C24.8 10.2 25.2 10.2 25.5 10.5C25.8 10.8 25.8 11.2 26 12Z"
            fill="#FFFFFF"
          />
          <path
            d="M17.5 17.5L11 24L12.5 25.5L19 19L17.5 17.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M13 14C11.5 15.5 12 18 14 20L20 14C18 12 15.5 11.5 13 14Z"
            fill="#FFFFFF"
            opacity="0.95"
          />
          <path
            d="M22 20C20.5 21.5 18 22 16 20L22 14C24 16 23.5 18.5 22 20Z"
            fill="#FFFFFF"
            opacity="0.75"
          />
        </svg>
      );

    case 'ibm':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 7h6v2H4V7zm9 0h6v2h-6V7zm9 0h5v2h-5V7zm-18 3h6v2H4v-2zm9 0h6v2h-6v-2zm9 0h5v2h-5v-2zm-18 3h6v2H4v-2zm9 0h6v2h-6v-2zm9 0h5v2h-5v-2zm-18 3h6v2H4v-2zm9 0h6v2h-6v-2zm9 0h5v2h-5v-2zm-18 3h6v2H4v-2zm9 0h6v2h-6v-2zm9 0h5v2h-5v-2zm-18 3h6v2H4v-2zm9 0h6v2h-6v-2zm9 0h5v2h-5v-2zm-18 3h6v2H4v-2zm9 0h6v2h-6v-2zm9 0h5v2h-5v-2z" fill="#0F62FE" />
        </svg>
      );

    case 'intel':
      return (
        <svg viewBox="0 0 36 24" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <text
            x="18"
            y="16"
            textAnchor="middle"
            fill="#0071C5"
            fontSize="14"
            fontWeight="bold"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-0.5px"
          >
            intel
          </text>
          <path
            d="M 5 6 C 14 0, 24 0, 31 6"
            stroke="#0071C5"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 5 18 C 14 24, 24 24, 31 18"
            stroke="#0071C5"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hackerrank':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M16 2L3.5 9.2V22.8L16 30L28.5 22.8V9.2L16 2Z"
            fill="#00EA64"
          />
          <path
            d="M13 10V22H15V17H17V22H19V10H17V15H15V10H13Z"
            fill="#0E1E25"
          />
        </svg>
      );

    default:
      return null;
  }
};

export default CertificationBrandIcon;

