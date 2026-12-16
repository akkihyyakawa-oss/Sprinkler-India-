'use client';

import React from 'react';
import { MessageCircle, ClipboardList } from 'lucide-react';
import { useEnquiry } from './EnquiryContext';
import { useLanguage } from './LanguageContext';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';

export default function WhatsAppFloatButton() {
  const { totalCount, openDrawer } = useEnquiry();
  const { t } = useLanguage();

  const quickWhatsapp = buildWhatsAppUrl(t.whatsappFloat.quickMessage);

  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2.5">
      {totalCount > 0 && (
        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Open Enquiry List with ${totalCount} items`}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0B3D2E] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#104F3C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2"
        >
          <ClipboardList className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">
            {t.whatsappFloat.enquiryLabel} ({totalCount})
          </span>
        </button>
      )}

      <a
        href={quickWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with The Sprinkler India on WhatsApp"
        className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#16A34A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 sm:w-auto sm:gap-2 sm:px-4"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
          {t.whatsappFloat.whatsappLabel}
        </span>
      </a>
    </div>
  );
}
