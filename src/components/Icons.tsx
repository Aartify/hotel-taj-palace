import React from 'react';

interface IconProps {
  className?: string;
}

export const ArrowOutwardIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    aria-hidden="true"
  >
    <path strokeLinecap="square" strokeLinejoin="miter" d="M7 17L17 7M17 7H8M17 7V16" />
  </svg>
);

export const ArrowBackIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    aria-hidden="true"
  >
    <path strokeLinecap="square" strokeLinejoin="miter" d="M19 12H5M5 12L11 6M5 12L11 18" />
  </svg>
);

export const ArrowForwardIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    aria-hidden="true"
  >
    <path strokeLinecap="square" strokeLinejoin="miter" d="M5 12H19M19 12L13 6M19 12L13 18" />
  </svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    aria-hidden="true"
  >
    <path strokeLinecap="square" d="M4 7H20M4 12H20M4 17H20" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={className}
    aria-hidden="true"
  >
    <path strokeLinecap="square" d="M6 6L18 18M18 6L6 18" />
  </svg>
);
