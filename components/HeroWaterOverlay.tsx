'use client';

import React from 'react';

const DROPLETS = [
  { left: '16%', top: '54%', delay: '0s', size: 'h-1.5 w-1.5' },
  { left: '22%', top: '48%', delay: '0.7s', size: 'h-2 w-2' },
  { left: '28%', top: '56%', delay: '1.4s', size: 'h-1.5 w-1.5' },
  { left: '66%', top: '50%', delay: '0.4s', size: 'h-2 w-2' },
  { left: '74%', top: '44%', delay: '1.1s', size: 'h-1.5 w-1.5' },
  { left: '81%', top: '55%', delay: '1.8s', size: 'h-2 w-2' },
  { left: '46%', top: '42%', delay: '2.2s', size: 'h-1.5 w-1.5' },
  { left: '58%', top: '46%', delay: '0.9s', size: 'h-1.5 w-1.5' },
];

export default function HeroWaterOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {DROPLETS.map((drop, index) => (
        <span
          key={index}
          style={{
            left: drop.left,
            top: drop.top,
            animationDelay: drop.delay,
          }}
          className={`hero-mist-particle absolute rounded-full bg-[#BAE6FD]/80 shadow-[0_0_8px_rgba(125,211,252,0.65)] ${drop.size}`}
        />
      ))}
    </div>
  );
}
