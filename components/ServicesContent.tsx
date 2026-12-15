'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import IrrigationPlanner from '@/components/IrrigationPlanner';
import Reveal from '@/components/Reveal';
import { useLanguage } from '@/components/LanguageContext';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';

export default function ServicesContent() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.services.whatsappMessage);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#0B3D2E]/10 bg-[#F4F8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#0284C7]">{t.services.eyebrow}</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-tight tracking-tight text-[#0B3D2E] text-balance">
              {t.services.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#3E5A4F] sm:text-lg">
              {t.services.description}
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service List */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-[#0B3D2E]/12 border-y border-[#0B3D2E]/12">
            {t.services.items.map((service, index) => (
              <Reveal key={service.number} delay={index * 0.04}>
                <article className="py-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="text-xs font-medium text-[#547064]">
                      <span className="font-mono font-bold text-[#0284C7]">{service.number}</span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span>{service.category}</span>
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#0B3D2E] text-balance">
                      {service.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-base leading-relaxed text-[#365247]">
                      {service.description}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {service.deliverables.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#425E53]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Interactive Farm Planner */}
      <IrrigationPlanner />

      {/* Direct Booking Band */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#0B3D2E]/12 bg-[#0B3D2E] p-8 sm:p-12 text-white flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                {t.services.bookingTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#C8DFD5]">
                {t.services.bookingDescription}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row shrink-0">
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3D2E] hover:bg-[#EAF5EE] whitespace-nowrap"
              >
                <span>{t.services.openEnquiryForm}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.services.chatWhatsApp}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 font-mono text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                <span>{t.services.callUs}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
