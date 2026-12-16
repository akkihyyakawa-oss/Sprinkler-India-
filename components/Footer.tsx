'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import SprinklerBrandLogo from './SprinklerBrandLogo';
import { useLanguage } from './LanguageContext';
import { SITE_CONFIG } from '@/lib/site-config';
import { PRODUCT_CATEGORIES } from '@/lib/products-data';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';

export default function Footer() {
  const { t } = useLanguage();
  const whatsappLink = buildWhatsAppUrl(t.footer.whatsappPrefill);

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#072A20] text-[#E6F1EC] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="The Sprinkler India Home">
              <SprinklerBrandLogo size="md" theme="dark" />
            </Link>
            <p className="text-sm font-semibold tracking-wide text-[#7DD3FC]">
              {t.brand.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#B9D1C7] max-w-sm">
              {t.footer.summary}
            </p>
            <div className="pt-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.footer.whatsappEnquiry}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {t.footer.companyHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B9D1C7]">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {t.footer.productRangeHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B9D1C7]">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                  >
                    {t.categories[category.id].name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              {t.footer.officeHeading}
            </h3>
            <ul className="space-y-3 text-sm text-[#B9D1C7]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" />
                <span>{t.brand.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                  <span className="font-mono tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#7DD3FC]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B9D1C7]" />
                <span>{t.brand.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#91B5A7] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} The Sprinkler India ({SITE_CONFIG.domain}).{' '}
            {t.footer.rightsReserved}
          </p>
          <p>{t.brand.servingMaharashtra}</p>
        </div>
      </div>
    </footer>
  );
}
