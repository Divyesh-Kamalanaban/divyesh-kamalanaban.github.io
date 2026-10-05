import React from 'react';

export interface MarqueeIconProps {
  name: string;
  color?: string;
  className?: string;
}

export const MarqueeIcon: React.FC<MarqueeIconProps> = ({
  name,
  color,
  className = 'w-4 h-4 sm:w-4.5 sm:h-4.5',
}) => {
  const normalized = name.toUpperCase().replace(/\s+/g, '-');
  const iconColor = color || '#C6FA14';

  switch (normalized) {
    case 'TENSORFLOW':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2L2 7.8v8.4l4.5 2.6V13l5.5 3.2V2zm0 0l10 5.8v8.4l-4.5 2.6V13L12 16.2V2z" />
        </svg>
      );

    case 'PYTORCH':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M13.5 2.5a6.5 6.5 0 0 0-4.6 1.9l-4.2 4.2a6.5 6.5 0 0 0 0 9.2l.5.5.9-.9-.5-.5a5.2 5.2 0 0 1 0-7.4l4.2-4.2a5.2 5.2 0 0 1 7.4 0 5.2 5.2 0 0 1 0 7.4l-2.1 2.1a2.6 2.6 0 0 1-3.7 0l-.5-.5.9-.9.5.5a1.3 1.3 0 0 0 1.9 0l2.1-2.1a6.5 6.5 0 0 0 0-9.2 6.5 6.5 0 0 0-4.9-1.5zM14 6a1 1 0 1 1-1-1 1 1 0 0 1 1 1z" />
        </svg>
      );

    case 'LANGCHAIN':
    case 'LANGCHAIN-AI':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      );

    case 'KERAS':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M2 2h20v20H2V2zm4.5 4.5v11h2.5v-4.5l4.5 4.5h3.5L12 12l4.5-5.5h-3.5L9 10.5V6.5H6.5z" />
        </svg>
      );

    case 'TRANSFORMERS':
    case 'HUGGINGFACE/TRANSFORMERS':
    case 'HUGGING-FACE':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-4 7a1.5 1.5 0 1 1-1.5 1.5A1.5 1.5 0 0 1 8 9zm8 0a1.5 1.5 0 1 1-1.5 1.5A1.5 1.5 0 0 1 16 9zm-8 6a4 4 0 0 0 8 0H8z" />
        </svg>
      );

    case 'MLFLOW':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2L2 9.5l3.5 2.6L12 7.2l6.5 4.9L22 9.5 12 2zm0 7.5L5.5 14.4l3.2 2.4L12 14.3l3.3 2.5 3.2-2.4L12 9.5zm0 7.3l-3.3 2.5 3.3 2.7 3.3-2.7-3.3-2.5z" />
        </svg>
      );

    case 'REACT':
    case 'REACT-19':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="1.8">
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill={iconColor} />
        </svg>
      );

    case 'NEXT.JS':
    case 'VERCEL/NEXT.JS':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.5 13.5l-6-8.5H9v9h1.5v-6.5l5.5 7.8a8.5 8.5 0 0 1-.5-1.8z" />
        </svg>
      );

    case 'FASTAPI':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.5l-5.5-4h4.5l-1-5 5.5 4h-4.5l1 5z" />
        </svg>
      );

    case 'OLLAMA':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 3c-4.4 0-8 3.6-8 8 0 2.2.9 4.2 2.4 5.7V21h11.2v-4.3c1.5-1.5 2.4-3.5 2.4-5.7 0-4.4-3.6-8-8-8zm-2.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
        </svg>
      );

    case 'ESP32-S3':
    case 'ESP32':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="8" y="8" width="8" height="8" />
          <line x1="1" y1="9" x2="4" y2="9" />
          <line x1="1" y1="15" x2="4" y2="15" />
          <line x1="20" y1="9" x2="23" y2="9" />
          <line x1="20" y1="15" x2="23" y2="15" />
        </svg>
      );

    case 'POST-QUANTUM-CRYPTO':
    case 'POST-QUANTUM-SECURITY':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          <circle cx="12" cy="16" r="1.5" fill={iconColor} />
        </svg>
      );

    case 'ONNX-RUNTIME':
    case 'MICROSOFT/ONNXRUNTIME':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 3.3l6.5 3.6-2.5 1.4-4-2.2-4 2.2-2.5-1.4L12 5.3zm-7 4.7l3 1.7v4.6l-3-1.7V10zm8 8.4l-3-1.7v-4.6l3 1.7v4.6zm1-4.6l3-1.7v4.6l-3 1.7v-4.6z" />
        </svg>
      );

    case 'C/C++':
    case 'C-/-C++':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 9a4 4 0 1 0 0 6" />
          <path d="M14 12h3m-1.5-1.5v3" />
          <path d="M19 12h3m-1.5-1.5v3" />
        </svg>
      );

    case 'FREERTOS':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );

    case 'PANDAPOWER':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M7 8l10 0M5 14l14 0M8 8l-3 14M16 8l3 14M9 2l3 6 3-6" />
        </svg>
      );

    case 'PRISMA':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12.5 2.2a1 1 0 0 0-1.4.1L3.3 14.8a1 1 0 0 0 .2 1.3l7.6 5.6a1 1 0 0 0 1.2 0l7.4-5.6a1 1 0 0 0 .2-1.3L12.5 2.2zm-.7 3.5l5.5 8.7-5.5 4.1-5.5-4.1 5.5-8.7z" />
        </svg>
      );

    case 'LANGGRAPH':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <path d="M8.5 7.5L15.5 7.5M16.5 8.5L13.5 15.5M10.5 15.5L7.5 8.5" />
        </svg>
      );

    case 'TINYML':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="5" width="14" height="14" rx="2" />
          <circle cx="9" cy="9" r="1.5" fill={iconColor} />
          <circle cx="15" cy="9" r="1.5" fill={iconColor} />
          <circle cx="12" cy="15" r="1.5" fill={iconColor} />
          <path d="M9 9l3 6 3-6" />
          <line x1="2" y1="9" x2="5" y2="9" />
          <line x1="2" y1="15" x2="5" y2="15" />
          <line x1="19" y1="9" x2="22" y2="9" />
          <line x1="19" y1="15" x2="22" y2="15" />
          <line x1="9" y1="2" x2="9" y2="5" />
          <line x1="15" y1="2" x2="15" y2="5" />
          <line x1="9" y1="19" x2="9" y2="22" />
          <line x1="15" y1="19" x2="15" y2="22" />
        </svg>
      );

    case 'BITSANDBYTES':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" opacity="0.6" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" opacity="0.6" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );

    case 'KAGGLE':
      return (
        <svg viewBox="0 0 32 32" className={className} fill={iconColor}>
          <path d="M18.8 16.5L25.3 7H20.6L15.4 14.6V7H11.5v18h3.9v-7.1l5.5 7.1h4.9L18.8 16.5z" />
        </svg>
      );

    case 'ZEEK':
    case 'ZEEK-TELEMETRY':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );

    case 'GOOGLE-CLOUD':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
        </svg>
      );

    case 'OPENAI':
    case 'OPENAI/EVALS':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19.7 14.5a4.2 4.2 0 0 0 .4-2.8 4.3 4.3 0 0 0-2.3-3.1l-.8-.4V6.7a4.2 4.2 0 0 0-2.5-3.8 4.3 4.3 0 0 0-3.6.4L9.1 4.3l-.8.5a4.2 4.2 0 0 0-2 2.6 4.3 4.3 0 0 0 .5 3.6l.8 1.4-1.2.7a4.2 4.2 0 0 0-1.8 3.5 4.3 4.3 0 0 0 2 3.3l1.8 1 .8.4v1.5a4.2 4.2 0 0 0 2.5 3.8 4.3 4.3 0 0 0 3.6-.4l1.8-1 .8-.5a4.2 4.2 0 0 0 2-2.6 4.3 4.3 0 0 0-.5-3.6l-.8-1.4 1.2-.7a4.2 4.2 0 0 0 1.8-3.5z" />
        </svg>
      );

    case 'AWS':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-5l4.5 2.5-4.5 2.5z" />
        </svg>
      );

    case 'NVIDIA':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M4 12c0-4.4 3.6-8 8-8 3.2 0 6 1.9 7.2 4.6l-2.1 1.2C16.3 8.3 14.3 7 12 7c-2.8 0-5 2.2-5 5s2.2 5 5 5c1.9 0 3.5-.9 4.4-2.4l2.2 1.1C17.2 17.6 14.8 19 12 19c-4.4 0-8-3.6-8-8z" />
        </svg>
      );

    case 'DOCKER':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M13 10.5h2v2h-2v-2zm-3 0h2v2h-2v-2zm-3 0h2v2H7v-2zm6-3h2v2h-2v-2zm-3 0h2v2h-2v-2zm-3 0h2v2H7v-2zm6-3h2v2h-2V4.5zm-3 0h2v2h-2V4.5zM22 13c-.3 0-.6 0-.8.1-.5-.8-1.4-1.3-2.4-1.3-.4 0-.7.1-1.1.2-.5-1.2-1.7-2-3-2H2v3c0 4.4 3.6 8 8 8 5.3 0 9.8-3.8 10.7-9 .8-.1 1.3-.8 1.3-1.5 0-.8-.7-1.5-1.5-1.5h1.5z" />
        </svg>
      );

    case 'GITHUB':
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      );

    default:
      // Material Design 4-pointed Star Glyph
      return (
        <svg viewBox="0 0 24 24" className={className} fill={iconColor}>
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
      );
  }
};

export default MarqueeIcon;

