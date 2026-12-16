'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, MessageCircle, ArrowRight, FileDown } from 'lucide-react';
import { useEnquiry } from './EnquiryContext';
import { useLanguage } from './LanguageContext';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';
import { SITE_CONFIG } from '@/lib/site-config';

export default function EnquiryBasketDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQty, removeItem, clearBasket, totalCount } =
    useEnquiry();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const whatsappMessage = [
    t.drawer.whatsappHeader,
    ...items.map((item) => `- ${item.name} (${item.sku}) × ${item.qty}`),
  ].join('\n');

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleDownloadSummary = () => {
    const lines = [
      'THE SPRINKLER INDIA — PRODUCT ENQUIRY LIST',
      `Tagline: ${t.brand.tagline}`,
      `Website: ${SITE_CONFIG.domain} | Phone: ${SITE_CONFIG.phoneDisplay} | Email: ${SITE_CONFIG.email}`,
      '------------------------------------------------------------',
      ...items.map((item, idx) => `${idx + 1}. ${item.name} [${item.sku}] — Qty: ${item.qty}`),
      '------------------------------------------------------------',
      `Total Selected Units/Sets: ${totalCount}`,
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sprinkler-india-enquiry-list.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#072A20]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={t.drawer.title}
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#0B3D2E]/10 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B3D2E]">{t.drawer.title}</h2>
            <p className="text-xs text-[#4C685D] tabular-nums">
              {totalCount} {totalCount === 1 ? t.drawer.itemSingular : t.drawer.itemPlural}{' '}
              {t.drawer.shortlistedSuffix}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label={t.drawer.closeAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#365247] transition-colors hover:bg-[#F3F8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <p className="font-display text-base font-semibold text-[#0B3D2E]">
                {t.drawer.emptyTitle}
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#4C685D]">{t.drawer.emptyDescription}</p>
              <Link
                href="/#farm-planner"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B3D2E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#15803D]"
              >
                <span>{t.drawer.browseProducts}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#0B3D2E]/10">
              {items.map((item) => (
                <li key={item.id} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#0B3D2E]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#547064]">{item.sku}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#547064] transition-colors hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-xs text-[#547064]">{t.drawer.unitsLabel}</span>
                    <div className="inline-flex items-center rounded-lg border border-[#0B3D2E]/15 bg-[#F7FAF8]">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Decrease quantity for ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-[#0B3D2E] hover:bg-[#E8F2EC] rounded-l-lg"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[2.25rem] text-center font-mono text-sm font-semibold text-[#0B3D2E] tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label={`Increase quantity for ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-[#0B3D2E] hover:bg-[#E8F2EC] rounded-r-lg"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#0B3D2E]/10 bg-[#F7FAF8] px-6 py-4 space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.drawer.sendWhatsApp}</span>
            </a>

            <Link
              href="/contact"
              onClick={closeDrawer}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B3D2E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#104F3C]"
            >
              <span>{t.drawer.completeForm}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={handleDownloadSummary}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0284C7] hover:underline"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>{t.drawer.downloadList}</span>
              </button>
              <button
                type="button"
                onClick={clearBasket}
                className="text-xs font-medium text-[#547064] hover:text-red-700"
              >
                {t.drawer.clearList}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
