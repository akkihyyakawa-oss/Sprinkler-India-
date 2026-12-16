import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_COPY, buildFaqJsonLd } from './faq-data';
import type { Locale } from './i18n';

const EXPECTED_ENGLISH_QUESTIONS = [
  'What are the two types of drip irrigation?',
  'How long will drip irrigation last?',
  'Is drip irrigation expensive?',
  'How much does one drip cost?',
  'What is the price of a 300 meter drip pipe?',
  'What sprinkler india price?',
  'Where is sprinkler irrigation used in India?',
  'Water Sprinkler for home garden',
  'What sprinkler india for lawn?',
];

test('FAQ dataset includes all 9 requested questions in English, Marathi, and Hindi', () => {
  const locales: Locale[] = ['en', 'mr', 'hi'];

  assert.equal(FAQ_COPY.en.items.length, 9);
  assert.deepEqual(
    FAQ_COPY.en.items.map((item) => item.question),
    EXPECTED_ENGLISH_QUESTIONS
  );

  for (const locale of locales) {
    const section = FAQ_COPY[locale];
    assert.ok(section.eyebrow.trim().length > 0);
    assert.ok(section.headline.trim().length > 0);
    assert.equal(section.items.length, 9);

    for (const item of section.items) {
      assert.ok(item.id.trim().length > 0);
      assert.ok(item.question.trim().length > 10);
      assert.ok(item.answer.trim().length > 40);
    }
  }
});

test('buildFaqJsonLd outputs valid Schema.org FAQPage structured data for SEO', () => {
  const schema = buildFaqJsonLd('en');

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'FAQPage');
  assert.equal(schema.mainEntity.length, 9);

  for (const entity of schema.mainEntity) {
    assert.equal(entity['@type'], 'Question');
    assert.ok(entity.name.length > 0);
    assert.equal(entity.acceptedAnswer['@type'], 'Answer');
    assert.ok(entity.acceptedAnswer.text.length > 40);
  }
});
