import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOCALE_OPTIONS,
  TRANSLATIONS,
  getLocalizedProduct,
  localizeIrrigationPlan,
  parseLocale,
  type Locale,
} from './i18n';
import { PRODUCTS, PRODUCT_CATEGORIES } from './products-data';
import {
  CROP_OPTIONS,
  SOIL_OPTIONS,
  WATER_SOURCE_OPTIONS,
  calculateIrrigationPlan,
} from './irrigation-planner';

test('parseLocale validates supported locales and safely falls back to English', () => {
  assert.equal(parseLocale('en'), 'en');
  assert.equal(parseLocale('mr'), 'mr');
  assert.equal(parseLocale('hi'), 'hi');
  assert.equal(parseLocale('gu'), 'en');
  assert.equal(parseLocale(null), 'en');
  assert.equal(parseLocale(undefined), 'en');
  assert.equal(LOCALE_OPTIONS.length, 3);
});

test('all locales define complete category, crop, soil, water source, and product translations', () => {
  const locales: Locale[] = ['en', 'mr', 'hi'];

  for (const locale of locales) {
    const dict = TRANSLATIONS[locale];
    assert.ok(dict.brand.tagline.length > 5);
    assert.ok(dict.home.heroHeadline.length > 10);
    assert.equal(dict.home.coreServices.length, 4);
    assert.equal(dict.home.pillars.length, 3);
    assert.equal(dict.services.items.length, 5);
    assert.equal(dict.contact.districts.length, 13);
    assert.match(dict.brand.businessHours, /10:30|१०:३०/);

    for (const cat of PRODUCT_CATEGORIES) {
      assert.ok(dict.categories[cat.id].name.trim().length > 0);
      assert.ok(dict.categories[cat.id].shortName.trim().length > 0);
      assert.ok(dict.categories[cat.id].description.trim().length > 0);
    }

    for (const crop of CROP_OPTIONS) {
      assert.ok(dict.planner.crops[crop.id].label.trim().length > 0);
      assert.ok(dict.planner.crops[crop.id].regionNote.trim().length > 0);
    }

    for (const soil of SOIL_OPTIONS) {
      assert.ok(dict.planner.soils[soil.id].trim().length > 0);
    }

    for (const src of WATER_SOURCE_OPTIONS) {
      assert.ok(dict.planner.waterSources[src.id].trim().length > 0);
    }

    for (const product of PRODUCTS) {
      const localized = getLocalizedProduct(product, locale);
      assert.ok(localized.name.trim().length > 0);
      assert.ok(localized.tagline.trim().length > 0);
    }
  }
});

test('localizeIrrigationPlan returns authentic Marathi and Hindi recommendations without breaking calculations', () => {
  const input = {
    crop: 'sugarcane' as const,
    acres: 5,
    soil: 'medium-black' as const,
    waterSource: 'farm-pond-canal' as const,
  };
  const basePlan = calculateIrrigationPlan(input);

  const mrPlan = localizeIrrigationPlan(basePlan, input, 'mr');
  assert.match(mrPlan.cropLabel, /ऊस/);
  assert.match(mrPlan.recommendedSystem, /ठिबक/);
  assert.match(mrPlan.filtrationRecommendation, /डिस्क फिल्टर/);
  assert.equal(mrPlan.estimatedZones, basePlan.estimatedZones);

  const hiPlan = localizeIrrigationPlan(basePlan, input, 'hi');
  assert.match(hiPlan.cropLabel, /गन्ना/);
  assert.match(hiPlan.recommendedSystem, /ड्रिप/);
  assert.match(hiPlan.filtrationRecommendation, /डिस्क फिल्टर/);
  assert.equal(hiPlan.estimatedZones, basePlan.estimatedZones);
});
