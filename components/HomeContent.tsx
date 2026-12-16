'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  Compass,
  Wrench,
  ShieldCheck,
  Droplets,
} from 'lucide-react';
import SprinklerBrandLogo from '@/components/SprinklerBrandLogo';
import HeroWaterOverlay from '@/components/HeroWaterOverlay';
import IrrigationPlanner from '@/components/IrrigationPlanner';
import FaqSection from '@/components/FaqSection';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import { useLanguage } from '@/components/LanguageContext';
import { PRODUCT_CATEGORIES } from '@/lib/products-data';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';

const PILLAR_ICONS = [
  <Droplets key="droplets" className="h-5 w-5 text-[#0284C7]" />,
  <ShieldCheck key="shield" className="h-5 w-5 text-[#15803D]" />,
  <Compass key="compass" className="h-5 w-5 text-[#0B3D2E]" />,
];

export default function HomeContent() {
  const { t } = useLanguage();
  const whatsappEnquiry = buildWhatsAppUrl(t.home.whatsappMessage);

  const featuredDrip = PRODUCT_CATEGORIES[0];
  const featuredSprinkler = PRODUCT_CATEGORIES[1];
  const remainingCategories = PRODUCT_CATEGORIES.slice(2);

  const dripText = t.categories[featuredDrip.id];
  const sprinklerText = t.categories[featuredSprinkler.id];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#06241B] text-white">
        {/* Background Agricultural Photography */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-maharashtra.jpg"
            alt="Sunlit Maharashtra agricultural fields irrigated by precision overhead sprinklers"
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051F17]/92 via-[#072B20]/74 to-[#072B20]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051F17]/80 via-transparent to-[#051F17]/35" />
          <HeroWaterOverlay />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <div className="mb-5">
              <SprinklerBrandLogo size="lg" theme="dark" />
            </div>

            <p className="text-sm font-semibold tracking-wide text-[#7DD3FC]">
              {t.brand.locationShort} · {t.brand.tagline}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.15rem,4.5vw,3.65rem)] font-extrabold leading-[1.12] tracking-tight text-white text-balance">
              {t.home.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D8EAE2] sm:text-lg">
              {t.home.heroDescription}
            </p>

            {/* Primary CTA + Calm Secondary Action */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href="#product-range"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06241B]"
              >
                <span>{t.home.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href="#farm-planner"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/20"
              >
                <span>{t.home.heroSecondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT RANGE ASYMMETRIC BENTO SHOWCASE */}
      <section id="product-range" className="bg-white py-16 sm:py-24 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#15803D]">{t.home.rangeEyebrow}</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B3D2E] sm:text-4xl text-balance">
                  {t.home.rangeHeadline}
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] whitespace-nowrap"
              >
                <span>{t.home.viewFullCatalog}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Row 1: Asymmetric Featured Categories (7 / 5 split) */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            <Reveal className="lg:col-span-7 flex">
              <TiltCard className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-[#F7FAF8]">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <Image
                    src={featuredDrip.image}
                    alt={dripText.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-medium text-[#547064]">{t.home.dripMeta}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#0B3D2E]">
                      {dripText.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3E5A4F]">
                      {dripText.description}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0B3D2E]"
                    >
                      <span>{t.home.exploreDrip}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 flex">
              <TiltCard className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#0B3D2E]/12 bg-[#F7FAF8]">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <Image
                    src={featuredSprinkler.image}
                    alt={sprinklerText.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-medium text-[#547064]">{t.home.sprinklerMeta}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#0B3D2E]">
                      {sprinklerText.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3E5A4F]">
                      {sprinklerText.description}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1]"
                    >
                      <span>{t.home.exploreSprinklers}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>

          {/* Row 2: 4 Supporting Categories */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {remainingCategories.map((category, idx) => {
              const catText = t.categories[category.id];
              return (
                <Reveal key={category.id} delay={idx * 0.05} className="flex">
                  <Link
                    href="/contact"
                    className="group flex w-full flex-col justify-between rounded-2xl border border-[#0B3D2E]/12 bg-white p-6 transition-colors hover:border-[#15803D]/45 hover:bg-[#FAFDFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#547064]">
                        0{idx + 3} / {t.home.categoryLabel}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#0B3D2E] group-hover:text-[#15803D] transition-colors">
                        {catText.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#466257]">
                        {catText.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7]">
                      <span>{t.home.viewProducts}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE MAHARASHTRA FARM IRRIGATION PLANNER */}
      <IrrigationPlanner />

      {/* 4. SERVICES & AGRONOMIC APPROACH */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="text-sm font-semibold text-[#15803D]">{t.home.beyondEyebrow}</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B3D2E] sm:text-4xl text-balance">
                {t.home.beyondHeadline}
              </h2>
              <p className="text-base leading-relaxed text-[#3E5A4F]">
                {t.home.beyondDescription}
              </p>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#0B3D2E]/10 mt-6">
                <Image
                  src="/images/about-farm-planning.jpg"
                  alt="Irrigation filtration manifold beside a Maharashtra orchard at sunrise"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D2E] hover:text-[#15803D]"
                >
                  <span>{t.home.exploreServices}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-[#0B3D2E]/10 border-y border-[#0B3D2E]/10">
              {t.home.coreServices.map((service, idx) => (
                <Reveal key={service.num} delay={idx * 0.06}>
                  <div className="py-6 sm:py-7 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono text-sm font-semibold text-[#0284C7] shrink-0">
                      {service.num}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B3D2E]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#425E53]">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ENGINEERING COMMITMENT BAND (Honest startup pillars — no fake stats) */}
      <section className="bg-[#F4F8F5] py-16 border-t border-[#0B3D2E]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.home.pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.07}>
                <div className="space-y-2.5">
                  {PILLAR_ICONS[idx]}
                  <h3 className="font-display text-lg font-bold text-[#0B3D2E]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#425E53]">{pillar.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SEO FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* 7. DIRECT CONSULTATION CONVERSION BAND */}
      <section className="bg-[#0B3D2E] text-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#7DD3FC]">{t.home.ctaEyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                {t.home.ctaHeadline}
              </h2>
              <p className="mt-3 text-base text-[#C8DFD5]">{t.home.ctaDescription}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0B3D2E] transition-colors hover:bg-[#EAF5EE] whitespace-nowrap"
              >
                <Wrench className="h-4 w-4 shrink-0" />
                <span>{t.home.ctaConsultation}</span>
              </Link>

              <a
                href={whatsappEnquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.home.ctaWhatsApp}</span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-mono text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
