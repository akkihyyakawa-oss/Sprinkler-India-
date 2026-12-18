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
      ? 'text-xl sm:text-3xl'
      : size === 'md'
        ? 'text-lg sm:text-xl'
        : 'text-[14px] sm:text-[17px]';

  const primaryText = isDark ? 'text-white' : 'text-[#0B3D2E]';
  const secondaryText = isDark ? 'text-[#7DD3FC]' : 'text-[#0284C7]';
  const animatedIClass = isDark
    ? 'brand-i-animate brand-i-theme-dark'
    : 'brand-i-animate brand-i-theme-light';

  const sprayScaleClass =
    size === 'lg' ? 'scale-125' : size === 'md' ? 'scale-100' : 'scale-[0.8]';
  const dropletColorPrimary = isDark
    ? 'bg-[#38BDF8] shadow-[0_0_5px_rgba(56,189,248,0.75)]'
    : 'bg-[#0284C7] shadow-[0_0_4px_rgba(2,132,199,0.55)]';
  const dropletColorLight = isDark
    ? 'bg-[#BAE6FD] shadow-[0_0_5px_rgba(186,230,253,0.8)]'
    : 'bg-[#38BDF8] shadow-[0_0_4px_rgba(56,189,248,0.65)]';

  return (
    <span
      className={`brand-wordmark-animate inline-block font-display font-extrabold leading-none tracking-[-0.01em] select-none whitespace-nowrap shrink-0 ${textSizeClass} ${className}`}
      aria-label="The Sprinkler India"
    >
      <span className={`${primaryText} mr-[0.14em]`}>
        The Spr
        <span className="relative inline-block">
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 bottom-[92%] -translate-x-1/2 w-0 h-0 overflow-visible select-none origin-bottom ${sprayScaleClass}`}
          >
            <span className={`water-droplet water-droplet-lo-1 ${dropletColorPrimary}`} />
            <span className={`water-droplet water-droplet-lo-2 ${dropletColorLight}`} />
            <span className={`water-droplet water-droplet-li-1 ${dropletColorLight}`} />
            <span className={`water-droplet water-droplet-c-1 ${dropletColorPrimary}`} />
            <span className={`water-droplet water-droplet-ri-1 ${dropletColorLight}`} />
            <span className={`water-droplet water-droplet-ro-1 ${dropletColorPrimary}`} />
            <span className={`water-droplet water-droplet-ro-2 ${dropletColorLight}`} />
          </span>
          <span className={animatedIClass} data-animated-letter="i">
            i
          </span>
        </span>
        nkler
      </span>{' '}
      <span className={secondaryText}>India</span>
    </span>
  );
}
