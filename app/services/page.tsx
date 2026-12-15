import React from 'react';
import type { Metadata } from 'next';
import ServicesContent from '@/components/ServicesContent';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Farm hydraulic layout planning, turnkey drip and sprinkler installation, filtration setup, maintenance support, and micro-irrigation technical guidance across Maharashtra.',
};

export default function ServicesPage() {
  return <ServicesContent />;
}
