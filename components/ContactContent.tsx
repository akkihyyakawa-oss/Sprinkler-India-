'use client';

import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { useLanguage } from '@/components/LanguageContext';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';

export default function ContactContent() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.contact.whatsappMessage);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#0B3D2E]/10 bg-[#F4F8F5] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#0284C7]">{t.contact.eyebrow}</p>
            <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.15rem)] font-extrabold leading-tight tracking-tight text-[#0B3D2E] text-balance">
              {t.contact.headline}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#3E5A4F]">
              {t.contact.description}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="py-12 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left Column: Direct Contact Channels */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-[#0B3D2E]/12 bg-[#FAFDFB] p-6 sm:p-7 space-y-5">
                <h2 className="font-display text-xl font-bold text-[#0B3D2E]">
                  {t.contact.directChannelsTitle}
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                    <div>
                      <p className="text-xs font-semibold text-[#547064]">
                        {t.contact.phoneEnquiry}
                      </p>
                      <a
                        href={`tel:${SITE_CONFIG.phoneRaw}`}
                        className="mt-0.5 block font-mono text-base font-bold text-[#0B3D2E] hover:text-[#15803D]"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                    <div>
                      <p className="text-xs font-semibold text-[#547064]">
                        {t.contact.whatsappDirect}
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center font-semibold text-[#15803D] hover:underline"
                      >
                        {t.contact.startWhatsAppChat}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" />
                    <div>
                      <p className="text-xs font-semibold text-[#547064]">
                        {t.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-0.5 block font-medium text-[#0B3D2E] hover:text-[#0284C7]"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" />
                    <div>
                      <p className="text-xs font-semibold text-[#547064]">
                        {t.contact.officeAddressLabel}
                      </p>
                      <p className="mt-0.5 leading-relaxed text-[#365247]">{t.brand.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#547064]" />
                    <div>
                      <p className="text-xs font-semibold text-[#547064]">
                        {t.contact.workingHoursLabel}
                      </p>
                      <p className="mt-0.5 text-[#365247]">{t.brand.businessHours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.contact.whatsappNow}</span>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B3D2E] hover:bg-[#F3F8F5]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t.contact.callDirectly}</span>
                  </a>
                </div>
              </div>

              {/* Service Coverage in Maharashtra */}
              <div className="rounded-2xl border border-[#0B3D2E]/12 bg-white p-6 sm:p-7">
                <h2 className="font-display text-lg font-bold text-[#0B3D2E]">
                  {t.contact.coverageTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#425E53]">
                  {t.contact.coverageDescription}
                </p>
                <p className="mt-4 text-sm leading-7 text-[#0B3D2E] font-medium">
                  {t.contact.districts.join(' · ')}
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Validated Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
