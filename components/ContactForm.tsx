'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send, AlertCircle, Trash2 } from 'lucide-react';
import {
  validateEnquiryForm,
  type EnquiryFieldErrors,
  type EnquiryFormData,
} from '@/lib/validation';
import { SITE_CONFIG } from '@/lib/site-config';
import { useEnquiry } from './EnquiryContext';
import { useLanguage } from './LanguageContext';

const INITIAL_FORM: EnquiryFormData = {
  fullName: '',
  phone: '',
  email: '',
  district: 'Pune',
  farmAreaAcres: '',
  cropType: '',
  interest: 'Drip Irrigation System',
  message: '',
};

function buildInitialForm(
  plannerPrefill: {
    cropLabel: string;
    acres: number;
    summaryText: string;
    interestLabel: string;
  } | null
): EnquiryFormData {
  if (!plannerPrefill) return INITIAL_FORM;
  return {
    ...INITIAL_FORM,
    farmAreaAcres: String(plannerPrefill.acres),
    cropType: plannerPrefill.cropLabel,
    interest:
      plannerPrefill.interestLabel === 'Impact Sprinkler'
        ? 'Sprinkler Irrigation System'
        : plannerPrefill.interestLabel === 'Mini-Sprinkler'
          ? 'Mini-Sprinkler / Rain Gun'
          : 'Drip Irrigation System',
    message: `Farm Planner Estimate:\n${plannerPrefill.summaryText}\n\nPlease share layout advice and product pricing.`,
  };
}

export default function ContactForm() {
  const { items, removeItem, clearBasket, plannerPrefill, setPlannerPrefill } = useEnquiry();
  const { t } = useLanguage();

  const [form, setForm] = useState<EnquiryFormData>(() => buildInitialForm(plannerPrefill));
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    whatsappUrl: string;
    normalizedPhone: string;
  } | null>(null);

  useEffect(() => {
    return () => {
      setPlannerPrefill(null);
    };
  }, [setPlannerPrefill]);

  const updateField = <K extends keyof EnquiryFormData>(key: K, value: EnquiryFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const localizeErrors = (rawErrors: EnquiryFieldErrors): EnquiryFieldErrors => {
    const localized: EnquiryFieldErrors = {};
    (Object.keys(rawErrors) as (keyof EnquiryFieldErrors)[]).forEach((key) => {
      if (rawErrors[key]) {
        localized[key] = t.contact.validationErrors[key] ?? rawErrors[key];
      }
    });
    return localized;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateEnquiryForm(form);
    if (!validation.valid) {
      setErrors(localizeErrors(validation.errors));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          selectedProducts: items.map((i) => ({ name: i.name, sku: i.sku, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(localizeErrors(data.errors));
        setServerError(data.message || t.contact.networkError);
        return;
      }

      setConfirmation({
        referenceId: data.referenceId,
        whatsappUrl: data.whatsappUrl,
        normalizedPhone: data.normalizedPhone,
      });
      setForm(INITIAL_FORM);
      setErrors({});
      clearBasket();
    } catch {
      setServerError(t.contact.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#15803D]/25 bg-[#F3FAF5] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]" />
          <div>
            <p className="text-xs font-semibold text-[#15803D]">{t.contact.receivedBadge}</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B3D2E]">
              {t.contact.thankYouTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#324E43]">
              {t.contact.referencePrefix}{' '}
              <strong className="font-mono font-bold text-[#0B3D2E]">
                {confirmation.referenceId}
              </strong>
              . {t.contact.contactBackPrefix}{' '}
              <span className="font-mono font-semibold text-[#0B3D2E]">
                +91 {confirmation.normalizedPhone}
              </span>{' '}
              {t.contact.duringHoursPrefix} ({t.brand.businessHours}).
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={confirmation.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.contact.sendFasterWhatsApp}</span>
          </a>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#0B3D2E]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B3D2E] hover:bg-[#F3F8F5]"
          >
            {t.contact.submitAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#0B3D2E]/12 bg-white p-6 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-[#0B3D2E]">{t.contact.formTitle}</h2>
        <p className="mt-1.5 text-sm text-[#4C685D]">{t.contact.formDescription}</p>
      </div>

      {items.length > 0 && (
        <div className="rounded-xl border border-[#0284C7]/25 bg-[#F2F9FD] p-4">
          <p className="text-xs font-semibold text-[#0369A1]">
            {t.contact.shortlistedAttached} ({items.length})
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 text-xs text-[#0B261D]"
              >
                <span>
                  {item.name} <span className="font-mono text-[#4C685D]">({item.sku})</span> ×{' '}
                  <strong className="font-mono">{item.qty}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name} from enquiry`}
                  className="text-[#547064] hover:text-red-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-semibold text-[#0B3D2E]">
            {t.contact.fullNameLabel} <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder={t.contact.fullNamePlaceholder}
            aria-invalid={Boolean(errors.fullName)}
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0B261D] focus:outline-none focus:ring-2 ${
              errors.fullName
                ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                : 'border-[#0B3D2E]/20 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-semibold text-[#0B3D2E]">
            {t.contact.phoneLabel} <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder={t.contact.phonePlaceholder}
            aria-invalid={Boolean(errors.phone)}
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 font-mono text-sm text-[#0B261D] focus:outline-none focus:ring-2 ${
              errors.phone
                ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                : 'border-[#0B3D2E]/20 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-semibold text-[#0B3D2E]">
            {t.contact.emailFieldLabel}{' '}
            <span className="text-xs font-normal text-[#547064]">{t.contact.optionalTag}</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@example.com"
            aria-invalid={Boolean(errors.email)}
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0B261D] focus:outline-none focus:ring-2 ${
              errors.email
                ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                : 'border-[#0B3D2E]/20 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-district"
            className="block text-sm font-semibold text-[#0B3D2E]"
          >
            {t.contact.districtLabel} <span className="text-red-600">*</span>
          </label>
          <select
            id="enquiry-district"
            name="district"
            value={form.district}
            onChange={(e) => updateField('district', e.target.value)}
            aria-invalid={Boolean(errors.district)}
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B261D] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25"
          >
            {SITE_CONFIG.serviceDistricts.map((dist, idx) => (
              <option key={dist} value={dist}>
                {t.contact.districts[idx] ?? dist}
              </option>
            ))}
            <option value="Other Maharashtra / Goa Location">{t.contact.otherDistrict}</option>
          </select>
          {errors.district && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.district}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-acres" className="block text-sm font-semibold text-[#0B3D2E]">
            {t.contact.acresLabel}
          </label>
          <input
            id="enquiry-acres"
            name="farmAreaAcres"
            type="number"
            min={0.5}
            step={0.5}
            value={form.farmAreaAcres}
            onChange={(e) => updateField('farmAreaAcres', e.target.value)}
            placeholder={t.contact.acresPlaceholder}
            aria-invalid={Boolean(errors.farmAreaAcres)}
            className={`mt-1.5 block min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 font-mono text-sm text-[#0B261D] focus:outline-none focus:ring-2 ${
              errors.farmAreaAcres
                ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                : 'border-[#0B3D2E]/20 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
            }`}
          />
          {errors.farmAreaAcres && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.farmAreaAcres}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-crop" className="block text-sm font-semibold text-[#0B3D2E]">
            {t.contact.cropLabel}
          </label>
          <input
            id="enquiry-crop"
            name="cropType"
            type="text"
            value={form.cropType}
            onChange={(e) => updateField('cropType', e.target.value)}
            placeholder={t.contact.cropPlaceholder}
            className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#0B3D2E]/20 px-3.5 py-2.5 text-sm text-[#0B261D] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-interest" className="block text-sm font-semibold text-[#0B3D2E]">
          {t.contact.interestLabel} <span className="text-red-600">*</span>
        </label>
        <select
          id="enquiry-interest"
          name="interest"
          value={form.interest}
          onChange={(e) => updateField('interest', e.target.value)}
          className="mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B261D] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25"
        >
          {t.contact.interestOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-semibold text-[#0B3D2E]">
          {t.contact.messageLabel} <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder={t.contact.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-[#0B261D] focus:outline-none focus:ring-2 ${
            errors.message
              ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
              : 'border-[#0B3D2E]/20 focus:border-[#0284C7] focus:ring-[#0284C7]/25'
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-red-700">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B3D2E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] sm:w-auto"
      >
        <Send className="h-4 w-4 shrink-0" />
        <span>{submitting ? t.contact.submittingLabel : t.contact.submitLabel}</span>
      </button>
    </form>
  );
}
