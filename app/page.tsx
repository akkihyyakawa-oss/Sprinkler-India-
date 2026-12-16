import React from 'react';
import HomeContent from '@/components/HomeContent';
import { buildFaqJsonLd } from '@/lib/faq-data';

export default function HomePage() {
  const faqJsonLd = buildFaqJsonLd('en');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeContent />
    </>
  );
}
