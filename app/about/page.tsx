import React from 'react';
import type { Metadata } from 'next';
import AboutContent from '@/components/AboutContent';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about The Sprinkler India — a newly established agricultural irrigation business in Maharashtra dedicated to smart drip and sprinkler systems.',
};

export default function AboutPage() {
  return <AboutContent />;
}
