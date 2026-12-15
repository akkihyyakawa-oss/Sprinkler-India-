'use client';

import React from 'react';

interface SprinklerBrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SprinklerBrandLogo({
  size = 'sm',
  theme = 'light',
  className = '',
}: SprinklerBrandLogoProps) {
  const isDark = theme === 'dark';

  const textSizeClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl tracking-[-0.03em]'
      : size === 'md'
        ? 'text-xl tracking-[-0.025em]'
        : 'text-base sm:text-lg tracking-[-0.02em]';

  const svgDimensions =
    size === 'lg'
      ? { width: 22, height: 34, marginClass: 'mx-[1px] translate-y-[2px]' }
      : size === 'md'
        ? { width: 17, height: 27, marginClass: 'mx-[0.5px] translate-y-[2px]' }
        : { width: 14, height: 23, marginClass: 'mx-[0.5px] translate-y-[2px]' };

  const primaryText = isDark ? 'text-white' : 'text-[#0B3D2E]';
  const secondaryText = isDark ? 'text-[#7DD3FC]' : 'text-[#0284C7]';
  const stemColor = isDark ? '#4ADE80' : '#15803D';
  const collarColor = isDark ? '#E2F5EB' : '#0B3D2E';
  const dropletMain = isDark ? '#38BDF8' : '#0284C7';
  const dropletLight = isDark ? '#BAE6FD' : '#38BDF8';

  return (
    <span
      className={`inline-flex items-baseline font-display font-extrabold leading-none select-none whitespace-nowrap shrink-0 ${textSizeClass} ${className}`}
      aria-label="SPRINKLER INDIA"
    >
      <span className={primaryText}>SPR</span>

      <span
        className={`relative inline-flex items-end justify-center align-baseline ${svgDimensions.marginClass}`}
        aria-hidden="true"
      >
        <svg
          width={svgDimensions.width}
          height={svgDimensions.height}
          viewBox="9 2 18 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <circle
            cx="18"
            cy="11"
            r="5.5"
            stroke={dropletLight}
            strokeWidth="1.2"
            className="sprinkler-ripple"
          />

          <g className="sprinkler-drop-l1">
            <path
              d="M15.5 10.5C13.5 8.8 11.8 8.2 10.6 8.8C9.8 9.2 10.2 10.7 11.4 11.1C12.7 11.5 14.3 11 15.5 10.5Z"
              fill={dropletMain}
            />
            <circle cx="8.5" cy="8.2" r="1.4" fill={dropletLight} />
          </g>

          <g className="sprinkler-drop-l2">
            <path
              d="M14.5 13C12.2 12.8 10.2 13.5 9.2 14.6C8.6 15.3 9.5 16.5 10.6 16.2C12 15.9 13.4 14.3 14.5 13Z"
              fill={dropletLight}
            />
            <circle cx="6.8" cy="16.2" r="1.2" fill={dropletMain} />
          </g>

          <g className="sprinkler-drop-r1">
            <path
              d="M20.5 10.5C22.5 8.8 24.2 8.2 25.4 8.8C26.2 9.2 25.8 10.7 24.6 11.1C23.3 11.5 21.7 11 20.5 10.5Z"
              fill={dropletMain}
            />
            <circle cx="27.5" cy="8.2" r="1.4" fill={dropletLight} />
          </g>

          <g className="sprinkler-drop-r2">
            <path
              d="M21.5 13C23.8 12.8 25.8 13.5 26.8 14.6C27.4 15.3 26.5 16.5 25.4 16.2C24 15.9 22.6 14.3 21.5 13Z"
              fill={dropletLight}
            />
            <circle cx="29.2" cy="16.2" r="1.2" fill={dropletMain} />
          </g>

          <g className="sprinkler-drop-c">
            <path
              d="M18 7.5C18 7.5 16.2 4.4 16.8 3.1C17.2 2.2 18.8 2.2 19.2 3.1C19.8 4.4 18 7.5 18 7.5Z"
              fill={dropletMain}
            />
          </g>

          <g className="sprinkler-nozzle-head">
            <rect x="13" y="11.5" width="10" height="3.2" rx="1.6" fill={collarColor} />
            <circle cx="18" cy="11" r="2.2" fill={dropletMain} />
          </g>

          <rect x="15.1" y="15.5" width="5.8" height="23.5" rx="1.5" fill={stemColor} />
          <rect x="13.8" y="19.5" width="8.4" height="2.4" rx="1" fill={collarColor} />
          <rect x="12.5" y="38.2" width="11" height="3.2" rx="1.3" fill={collarColor} />
        </svg>
      </span>

      <span className={primaryText}>NKLER</span>
      <span className={`ml-1.5 ${secondaryText}`}>INDIA</span>
    </span>
  );
}
