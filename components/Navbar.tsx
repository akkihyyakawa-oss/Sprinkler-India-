'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Menu, X } from 'lucide-react';
import SprinklerBrandLogo from './SprinklerBrandLogo';
import { useLanguage } from './LanguageContext';
import { LOCALE_OPTIONS } from '@/lib/i18n';

export default function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full max-w-full overflow-x-clip bg-white/95 backdrop-blur-md border-b border-[#0B3D2E]/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-w-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-md py-1"
          aria-label="The Sprinkler India Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Image
            src="/images/sprinkler-india-symbol.png"
            alt=""
            aria-hidden="true"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 640px) 44px, 60px"
            referrerPolicy="no-referrer"
            className="h-8 sm:h-10 md:h-11 w-auto shrink-0 object-contain select-none"
          />
          <SprinklerBrandLogo size="sm" theme="light" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((link) => {
            const isActive =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded ${
                  isActive
                    ? 'text-[#0B3D2E] font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-[#15803D]'
                    : 'text-[#365247] hover:text-[#0B3D2E]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0B3D2E] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
          >
            {t.nav.requestQuote}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0B3D2E]/15 text-[#0B3D2E] transition-colors hover:bg-[#F3F8F5] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#0B3D2E]/10 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navItems.map((link) => {
              const isActive =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EDF5F0] text-[#0B3D2E] font-semibold'
                      : 'text-[#365247] hover:bg-[#F6FAF7] hover:text-[#0B3D2E]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Language Selector inside Collapsible Hamburger Menu */}
            <div className="mt-3 border-t border-[#0B3D2E]/10 pt-3">
              <div className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold text-[#547064]">
                <Globe aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{t.nav.languageLabel}</span>
              </div>
              <div
                role="group"
                aria-label={t.nav.languageLabel}
                className="grid grid-cols-3 gap-1.5 rounded-lg border border-[#0B3D2E]/15 bg-[#F4F8F5] p-1"
              >
                {LOCALE_OPTIONS.map((option) => {
                  const active = locale === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setLocale(option.id);
                        setMobileMenuOpen(false);
                      }}
                      aria-pressed={active}
                      lang={option.htmlLang}
                      className={`min-h-[38px] rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        active
                          ? 'bg-[#0B3D2E] text-white shadow-xs'
                          : 'text-[#365247] hover:bg-white hover:text-[#0B3D2E]'
                      }`}
                    >
                      {option.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0B3D2E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                {t.nav.requestQuote}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
