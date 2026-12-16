'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { FAQ_COPY } from '@/lib/faq-data';

export default function FaqSection() {
  const { locale } = useLanguage();
  const copy = FAQ_COPY[locale];
  const [openId, setOpenId] = useState<string | null>(copy.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-24 border-t border-[#0B3D2E]/8"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7]">
            <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.eyebrow}</span>
          </p>
          <h2
            id="faq-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B3D2E] sm:text-4xl text-balance"
          >
            {copy.headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3E5A4F]">
            {copy.description}
          </p>
        </div>

        <div className="mt-10 divide-y divide-[#0B3D2E]/12 border-y border-[#0B3D2E]/12">
          {copy.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex w-full items-start justify-between gap-4 py-5 text-left font-display text-base sm:text-lg font-bold text-[#0B3D2E] transition-colors hover:text-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-md"
                  >
                    <span className="leading-snug">{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`mt-1 h-5 w-5 shrink-0 text-[#0284C7] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className={isOpen ? 'pb-5 pr-2 sm:pr-8' : undefined}
                >
                  <p className="text-sm sm:text-base leading-relaxed text-[#3E5A4F]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-xl border border-[#0B3D2E]/12 bg-[#F4F8F5] p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[#0B3D2E]">{copy.ctaPrompt}</p>
          <Link
            href="/contact"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0B3D2E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] whitespace-nowrap shrink-0"
          >
            <span>{copy.ctaButton}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
