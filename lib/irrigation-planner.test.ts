import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateIrrigationPlan,
  buildWhatsAppUrl,
  formatPlanSummary,
} from './irrigation-planner';
import { getProductsByCategory } from './products-data';

test('recommends Inline Drip for Sugarcane and adjusts mainline size by acreage', () => {
  const smallFarm = calculateIrrigationPlan({
    crop: 'sugarcane',
    acres: 1.5,
    soil: 'medium-black',
    waterSource: 'borewell',
  });
  assert.equal(smallFarm.systemBadge, 'Drip Irrigation');
  assert.match(smallFarm.mainlineSize, /63 mm/);
  assert.match(smallFarm.filtrationRecommendation, /Screen Filter/i);

  const largeFarm = calculateIrrigationPlan({
    crop: 'sugarcane',
    acres: 20,
    soil: 'heavy-clay',
    waterSource: 'farm-pond-canal',
  });
  assert.match(largeFarm.mainlineSize, /110 mm/);
  assert.match(largeFarm.filtrationRecommendation, /Disc Filter/i);
  assert.match(largeFarm.emitterOrNozzleSpec, /2\.0 LPH/);
  assert.equal(largeFarm.estimatedZones, 8);
});

test('recommends Impact Sprinkler for Soybean/Wheat and Mini-Sprinkler for Onion', () => {
  const wheat = calculateIrrigationPlan({
    crop: 'wheat-soybean',
    acres: 4,
    soil: 'medium-black',
    waterSource: 'open-well',
  });
  assert.equal(wheat.systemBadge, 'Impact Sprinkler');
  assert.ok(wheat.suggestedProductIds.includes('brass-impact-sprinkler'));

  const onion = calculateIrrigationPlan({
    crop: 'onion',
    acres: 3,
    soil: 'light-sandy',
    waterSource: 'borewell',
  });
  assert.equal(onion.systemBadge, 'Mini-Sprinkler');
  assert.ok(onion.suggestedProductIds.includes('mini-sprinkler-assembly'));
});

test('recommends Pressure Compensating Orchard Drip for Grapes and Pomegranate', () => {
  const grapes = calculateIrrigationPlan({
    crop: 'grapes',
    acres: 5,
    soil: 'medium-black',
    waterSource: 'farm-pond-canal',
  });
  assert.equal(grapes.systemBadge, 'Drip Irrigation');
  assert.match(grapes.recommendedSystem, /Pressure Compensating/i);
  assert.ok(grapes.suggestedProductIds.includes('online-pc-dripper-system'));
});

test('clamps invalid or extreme acreage cleanly and builds valid WhatsApp URL', () => {
  const clamped = calculateIrrigationPlan({
    crop: 'cotton',
    acres: -5,
    soil: 'light-sandy',
    waterSource: 'borewell',
  });
  assert.equal(clamped.acres, 1);

  const summary = formatPlanSummary(clamped);
  assert.match(summary, /Cotton \(1 Acres\)/);

  const url = buildWhatsAppUrl('Hello Sprinkler India & Co', '+91 98671 36886');
  assert.equal(
    url,
    'https://wa.me/919867136886?text=Hello%20Sprinkler%20India%20%26%20Co'
  );
});

test('product catalog filters cleanly by category and crop keyword', () => {
  const all = getProductsByCategory('all');
  assert.equal(all.length, 18);

  const filtersOnly = getProductsByCategory('filters');
  assert.equal(filtersOnly.length, 3);
  assert.ok(filtersOnly.every((p) => p.category === 'filters'));

  const grapeMatches = getProductsByCategory('all', 'grapes');
  assert.ok(grapeMatches.length >= 2);
});
