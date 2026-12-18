import test from 'node:test';
import assert from 'node:assert/strict';
import { NextRequest } from 'next/server';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  getCategoryById,
  getProductsByCategory,
} from './products-data';
import { SITE_CONFIG, NAV_LINKS } from './site-config';
import { calculateIrrigationPlan } from './irrigation-planner';
import { POST as submitEnquiry } from '../app/api/enquiry/route';

test('site configuration matches The Sprinkler India brand and official WhatsApp contact', () => {
  assert.equal(SITE_CONFIG.brandName, 'The Sprinkler India');
  assert.equal(SITE_CONFIG.displayName, 'The Sprinkler India');
  assert.equal(SITE_CONFIG.tagline, 'Smart Irrigation. Better Farming.');
  assert.equal(SITE_CONFIG.phoneDisplay, '+91 98671 36886');
  assert.equal(SITE_CONFIG.phoneRaw, '+919867136886');
  assert.equal(SITE_CONFIG.whatsappNumber, '919867136886');
  assert.equal(SITE_CONFIG.email, 'thesprinklerindia@gmail.com');
  assert.equal(SITE_CONFIG.businessHours, 'Monday to Friday, 10:30 AM to 06:00 PM IST');
  assert.equal(SITE_CONFIG.serviceDistricts.length, 13);
  assert.equal(SITE_CONFIG.serviceDistricts[0], 'Ahilyanagar');
  assert.equal(SITE_CONFIG.serviceDistricts[12], 'Goa');
  assert.match(SITE_CONFIG.address, /Samarth Krupa Building.*Dombivli \(East\).*421201/);
  assert.equal(NAV_LINKS.length, 4);
  assert.deepEqual(
    NAV_LINKS.map((l) => l.href),
    ['/', '/about', '/services', '/contact']
  );
});

test('all 6 product categories exist with unique IDs, unique SKUs, and non-empty technical specs', () => {
  assert.equal(PRODUCT_CATEGORIES.length, 6);
  const ids = new Set<string>();
  const skus = new Set<string>();

  for (const category of PRODUCT_CATEGORIES) {
    assert.equal(getCategoryById(category.id)?.id, category.id);
    const items = getProductsByCategory(category.id);
    assert.ok(items.length >= 3, `Expected at least 3 products in category ${category.id}`);
  }

  for (const product of PRODUCTS) {
    assert.equal(ids.has(product.id), false, `Duplicate product id: ${product.id}`);
    assert.equal(skus.has(product.sku), false, `Duplicate product sku: ${product.sku}`);
    ids.add(product.id);
    skus.add(product.sku);
    assert.ok(product.image.startsWith('/images/'), `Expected local image path for ${product.id}`);
    assert.ok(product.specs.length >= 3, `Expected specs on ${product.id}`);
    assert.ok(product.idealCrops.length >= 1, `Expected ideal crops on ${product.id}`);
  }
});

test('catalog search matches SKU, technical spec values, and returns empty array for nonsense query', () => {
  const bySku = getProductsByCategory('all', 'SI-SPR-BR20');
  assert.equal(bySku.length, 1);
  assert.equal(bySku[0].id, 'brass-impact-sprinkler');

  const bySpec = getProductsByCategory('filters', '120 Mesh');
  assert.ok(bySpec.length >= 2);

  const noMatch = getProductsByCategory('all', 'nonexistent-irrigation-part-xyz');
  assert.equal(noMatch.length, 0);
});

test('irrigation planner handles pomegranate, banana, vegetables, open-well filtration, and upper acreage cap', () => {
  const pomegranate = calculateIrrigationPlan({
    crop: 'pomegranate',
    acres: 8,
    soil: 'heavy-clay',
    waterSource: 'open-well',
  });
  assert.equal(pomegranate.systemBadge, 'Drip Irrigation');
  assert.match(pomegranate.filtrationRecommendation, /Y-Type Disc Filter/i);
  assert.match(pomegranate.emitterOrNozzleSpec, /4\.0 LPH Pressure Compensating/i);

  const banana = calculateIrrigationPlan({
    crop: 'banana',
    acres: 150,
    soil: 'light-sandy',
    waterSource: 'borewell',
  });
  assert.equal(banana.acres, 100);
  assert.match(banana.emitterOrNozzleSpec, /4\.0 LPH/);

  const vegetables = calculateIrrigationPlan({
    crop: 'vegetables',
    acres: 1.5,
    soil: 'medium-black',
    waterSource: 'farm-pond-canal',
  });
  assert.match(vegetables.spacingSpec, /raised bed/i);
  assert.ok(vegetables.suggestedProductIds.includes('y-type-disc-filter'));
});

test('POST /api/enquiry validates payloads, generates reference ID, and builds WhatsApp URL with shortlisted products', async () => {
  const validReq = new NextRequest('http://localhost:3000/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Amol Kulkarni',
      phone: '+91 98671 36886',
      email: 'amol@example.com',
      district: 'Satara',
      farmAreaAcres: '4',
      cropType: 'Sugarcane',
      interest: 'Drip Irrigation System',
      message: 'Please send quotation for 4 acres inline drip and disc filter in Satara.',
      selectedProducts: [
        { name: '16mm Cylindrical & Flat Inline Drip Lateral', sku: 'SI-DRP-1604', qty: 2 },
      ],
    }),
  });

  const okRes = await submitEnquiry(validReq);
  assert.equal(okRes.status, 200);
  const okBody = await okRes.json();
  assert.equal(okBody.ok, true);
  assert.match(okBody.referenceId, /^SI-\d{4}-\d{4}$/);
  assert.equal(okBody.normalizedPhone, '9867136886');
  assert.ok(okBody.whatsappUrl.startsWith('https://wa.me/919867136886?text='));
  assert.match(decodeURIComponent(okBody.whatsappUrl), /SI-DRP-1604/);

  const invalidReq = new NextRequest('http://localhost:3000/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: '',
      phone: '1234',
      district: '',
      interest: '',
      message: 'hi',
    }),
  });
  const badRes = await submitEnquiry(invalidReq);
  assert.equal(badRes.status, 400);
  const badBody = await badRes.json();
  assert.equal(badBody.ok, false);
  assert.ok(badBody.errors.fullName);
  assert.ok(badBody.errors.phone);
});
