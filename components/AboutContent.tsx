'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { useLanguage } from '@/components/LanguageContext';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';

export default function AboutContent() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.about.whatsappMessage);

  return (
    <div className="bg-white">
      {/* Header Band */}
      <section className="border-b border-[#0B3D2E]/10 bg-[#F4F8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#0284C7]">{t.about.eyebrow}</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-[#0B3D2E] text-balance">
              {t.about.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#3E5A4F] sm:text-lg">
              {t.about.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Feature Image */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-2xl border border-[#0B3D2E]/10">
              <Image
                src="/images/about-farm-planning.jpg"
                alt="Organized irrigation filtration station beside a sunlit Maharashtra grape and pomegranate orchard"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-[#0B3D2E]/12 bg-[#FAFDFB] p-8">
                <p className="text-xs font-semibold text-[#15803D]">{t.about.visionLabel}</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0B3D2E]">
                  {t.about.visionTitle}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#3E5A4F] sm:text-base">
                  {t.about.visionBody}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl border border-[#0B3D2E]/12 bg-[#FAFDFB] p-8">
                <p className="text-xs font-semibold text-[#0284C7]">{t.about.missionLabel}</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0B3D2E]">
                  {t.about.missionTitle}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#3E5A4F] sm:text-base">
                  {t.about.missionBody}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Engineering & Quality Focus */}
      <section className="border-y border-[#0B3D2E]/10 bg-[#F4F8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#15803D]">{t.about.standardsEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B3D2E] sm:text-4xl text-balance">
              {t.about.standardsHeadline}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.about.qualityPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#0B3D2E]/12 bg-white p-7">
                  <div className="flex items-start gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-[#15803D]" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B3D2E]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#425E53]">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Partner With Growers */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#0284C7]">{t.about.howWeWorkEyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B3D2E] text-balance">
                {t.about.howWeWorkHeadline}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#425E53] sm:text-base">
                {t.about.howWeWorkBody}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/#product-range"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B3D2E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
                >
                  <span>{t.about.browseProducts}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#15803D]/25 bg-[#EDF7F0] px-5 py-2.5 text-sm font-semibold text-[#15803D] hover:bg-[#DFF1E5]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.about.talkOnWhatsApp}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#0B3D2E]/10 border-y border-[#0B3D2E]/10">
              {t.about.workflowSteps.map((item) => (
                <div key={item.step} className="py-6 flex gap-5">
                  <span className="font-mono text-sm font-bold text-[#0284C7] shrink-0 pt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B3D2E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#425E53]">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
