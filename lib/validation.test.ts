import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeIndianPhone, validateEnquiryForm, type EnquiryFormData } from './validation';

const VALID_SAMPLE: EnquiryFormData = {
  fullName: 'Suresh Patil',
  phone: '+91 98230 12345',
  email: 'suresh.patil@example.com',
  district: 'Nashik',
  farmAreaAcres: '6',
  cropType: 'Grapes',
  interest: 'Drip Irrigation System',
  message: 'Need 16mm PC drip layout and disc filter quote for 6 acres in Nashik.',
};

test('sanitizes Indian phone numbers with country code or leading zero', () => {
  assert.equal(sanitizeIndianPhone('+91 98230-12345'), '9823012345');
  assert.equal(sanitizeIndianPhone('09823012345'), '9823012345');
  assert.equal(sanitizeIndianPhone('9823012345'), '9823012345');
});

test('accepts a complete valid enquiry form and allows blank optional email', () => {
  const res = validateEnquiryForm(VALID_SAMPLE);
  assert.equal(res.valid, true);
  assert.equal(res.normalizedPhone, '9823012345');
  assert.deepEqual(res.errors, {});

  const noEmail = validateEnquiryForm({ ...VALID_SAMPLE, email: '' });
  assert.equal(noEmail.valid, true);
});

test('rejects missing name, invalid phone, invalid email, bad acreage, and short message', () => {
  const res = validateEnquiryForm({
    fullName: 'A',
    phone: '12345',
    email: 'bad-email',
    district: '',
    farmAreaAcres: '-3',
    interest: '',
    cropType: '',
    message: 'Hi',
  });

  assert.equal(res.valid, false);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.email);
  assert.ok(res.errors.district);
  assert.ok(res.errors.farmAreaAcres);
  assert.ok(res.errors.interest);
  assert.ok(res.errors.message);
});
