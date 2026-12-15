'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Droplets,
  Sprout,
  Filter,
  ArrowRight,
  MessageCircle,
  Check,
  Plus,
} from 'lucide-react';
import {
  CROP_OPTIONS,
  SOIL_OPTIONS,
  WATER_SOURCE_OPTIONS,
  calculateIrrigationPlan,
  formatPlanSummary,
  buildWhatsAppUrl,
  type CropType,
  type SoilType,
  type WaterSourceType,
} from '@/lib/irrigation-planner';
import { PRODUCTS } from '@/lib/products-data';
import { useEnquiry } from './EnquiryContext';
import { useLanguage } from './LanguageContext';
import { getLocalizedProduct, localizeIrrigationPlan } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/site-config';

export default function IrrigationPlanner() {
  const router = useRouter();
  const { addMultipleProducts, openDrawer, setPlannerPrefill } = useEnquiry();
  const { locale, t } = useLanguage();

  const [crop, setCrop] = useState<CropType>('sugarcane');
  const [acres, setAcres] = useState<number>(5);
  const [soil, setSoil] = useState<SoilType>('medium-black');
  const [waterSource, setWaterSource] = useState<WaterSourceType>('borewell');
  const [kitAdded, setKitAdded] = useState(false);

  const basePlan = useMemo(
    () => calculateIrrigationPlan({ crop, acres, soil, waterSource }),
    [crop, acres, soil, waterSource]
  );

  const plan = useMemo(
    () => localizeIrrigationPlan(basePlan, { crop, acres, soil, waterSource }, locale),
    [basePlan, crop, acres, soil, waterSource, locale]
  );

  const suggestedProducts = useMemo(
    () =>
      plan.suggestedProductIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [plan.suggestedProductIds]
  );

  const whatsappUrl = useMemo(() => {
    const text = [
      `Hello ${SITE_CONFIG.displayName}, I used the Maharashtra Farm Irrigation Planner on sprinklerindia.com:`,
      formatPlanSummary(basePlan),
      'Please advise on layout design and quotation.',
    ].join('\n');
    return buildWhatsAppUrl(text);
  }, [basePlan]);

  const handleAddKitToEnquiry = () => {
    addMultipleProducts(suggestedProducts);
    setKitAdded(true);
    openDrawer();
    setTimeout(() => setKitAdded(false), 2500);
  };

  const handleSendToContactForm = () => {
    addMultipleProducts(suggestedProducts);
    setPlannerPrefill({
      cropLabel: plan.cropLabel,
      acres: plan.acres,
      summaryText: formatPlanSummary(basePlan),
      interestLabel: basePlan.systemBadge,
    });
    router.push('/contact');
  };

  return (
    <section
      id="farm-planner"
      aria-labelledby="planner-heading"
      className="bg-[#F4F8F5] py-16 sm:py-24 border-y border-[#0B3D2E]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0284C7]">{t.planner.eyebrow}</p>
          <h2
            id="planner-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B3D2E] sm:text-4xl text-balance"
          >
            {t.planner.headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#3E5A4F]">
            {t.planner.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-[#0B3D2E]/12 bg-white p-6 sm:p-8 space-y-6">
            <div>
              <label htmlFor="planner-crop" className="block text-sm font-semibold text-[#0B3D2E]">
                {t.planner.primaryCrop}
              </label>
              <select
                id="planner-crop"
                value={crop}
                onChange={(e) => setCrop(e.target.value as CropType)}
                className="mt-2 block w-full min-h-[44px] rounded-lg border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B261D] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25"
              >
                {CROP_OPTIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {t.planner.crops[item.id].label}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-[#547064]">
                {t.planner.crops[crop].regionNote}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="planner-acres"
                  className="block text-sm font-semibold text-[#0B3D2E]"
                >
                  {t.planner.farmArea}
                </label>
                <span className="font-mono text-sm font-semibold text-[#0284C7] tabular-nums">
                  {acres} {acres === 1 ? t.planner.acreSingular : t.planner.acrePlural}
                </span>
              </div>
              <input
                id="planner-acres"
                type="range"
                min={0.5}
                max={30}
                step={0.5}
                value={acres}
                onChange={(e) => setAcres(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#DCE9E1] accent-[#15803D]"
              />
              <div className="mt-1.5 flex justify-between font-mono text-xs text-[#547064] tabular-nums">
                <span>0.5 {t.planner.acreShort}</span>
                <span>5 {t.planner.acreShort}</span>
                <span>15 {t.planner.acreShort}</span>
                <span>30 {t.planner.acreShort}</span>
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#0B3D2E]">
                {t.planner.soilProfile}
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2">
                {SOIL_OPTIONS.map((option) => {
                  const active = soil === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSoil(option.id)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] items-center justify-between rounded-lg border px-3.5 py-2 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] ${
                        active
                          ? 'border-[#15803D] bg-[#EDF6F0] text-[#0B3D2E]'
                          : 'border-[#0B3D2E]/15 bg-white text-[#3E5A4F] hover:border-[#0B3D2E]/30'
                      }`}
                    >
                      <span>{t.planner.soils[option.id]}</span>
                      {active && <Check className="h-4 w-4 text-[#15803D] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="planner-water"
                className="block text-sm font-semibold text-[#0B3D2E]"
              >
                {t.planner.waterSource}
              </label>
              <select
                id="planner-water"
                value={waterSource}
                onChange={(e) => setWaterSource(e.target.value as WaterSourceType)}
                className="mt-2 block w-full min-h-[44px] rounded-lg border border-[#0B3D2E]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B261D] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/25"
              >
                {WATER_SOURCE_OPTIONS.map((src) => (
                  <option key={src.id} value={src.id}>
                    {t.planner.waterSources[src.id]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-[#0B3D2E]/12 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B3D2E]/10 pb-5">
              <div>
                <p className="text-xs font-medium text-[#547064]">
                  {t.planner.systemBadges[plan.systemBadge]} · {plan.cropLabel} · {plan.acres}{' '}
                  {plan.acres === 1 ? t.planner.acreSingular : t.planner.acrePlural}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0B3D2E]">
                  {plan.recommendedSystem}
                </h3>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#547064]">{t.planner.suggestedZones}</p>
                <p className="font-mono text-2xl font-bold text-[#0284C7] tabular-nums">
                  {plan.estimatedZones}{' '}
                  {plan.estimatedZones === 1 ? t.planner.zoneSingular : t.planner.zonePlural}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#547064]">
                  <Sprout className="h-3.5 w-3.5 text-[#15803D]" />
                  <span>{t.planner.layoutSpacing}</span>
                </dt>
                <dd className="text-sm leading-relaxed text-[#0B261D]">{plan.spacingSpec}</dd>
              </div>

              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#547064]">
                  <Droplets className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>{t.planner.emitterSizing}</span>
                </dt>
                <dd className="text-sm leading-relaxed text-[#0B261D]">
                  {plan.emitterOrNozzleSpec}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="text-xs font-semibold text-[#547064]">{t.planner.pipeSizing}</dt>
                <dd className="font-mono text-sm font-medium text-[#0B3D2E] tabular-nums">
                  {plan.mainlineSize}
                </dd>
              </div>

              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs font-semibold text-[#547064]">
                  <Filter className="h-3.5 w-3.5 text-[#0284C7]" />
                  <span>{t.planner.filtrationLabel}</span>
                </dt>
                <dd className="text-sm leading-relaxed text-[#0B261D]">
                  {plan.filtrationRecommendation}
                </dd>
              </div>
            </dl>

            <div className="mt-6 rounded-xl bg-[#F4F8F5] p-4 text-sm leading-relaxed text-[#2C473C]">
              <p>
                <strong className="font-semibold text-[#0B3D2E]">
                  {t.planner.agronomicNoteLabel}{' '}
                </strong>
                {plan.waterEfficiencyNote} {plan.fertigationNote}
              </p>
            </div>

            <div className="mt-6 border-t border-[#0B3D2E]/10 pt-5">
              <p className="text-xs font-semibold text-[#547064]">
                {t.planner.matchingComponents}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {suggestedProducts.map((item) => {
                  const localizedItem = getLocalizedProduct(item, locale);
                  return (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#0B3D2E]/10 bg-[#FAFDFB] px-3 py-2 text-xs"
                    >
                      <span className="font-medium text-[#0B3D2E] truncate">
                        {localizedItem.name}
                      </span>
                      <span className="font-mono text-[#547064] shrink-0">{item.sku}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleSendToContactForm}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B3D2E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] whitespace-nowrap"
              >
                <span>{t.planner.sendToForm}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={handleAddKitToEnquiry}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#0B3D2E]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B3D2E] transition-colors hover:bg-[#F3F8F5] whitespace-nowrap"
              >
                {kitAdded ? (
                  <>
                    <Check className="h-4 w-4 text-[#15803D]" />
                    <span>{t.planner.kitAdded}</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>{t.planner.addKitToList}</span>
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#15803D]/25 bg-[#EDF7F0] px-4 py-2.5 text-sm font-semibold text-[#15803D] transition-colors hover:bg-[#DFF1E5] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>{t.planner.whatsappPlan}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
