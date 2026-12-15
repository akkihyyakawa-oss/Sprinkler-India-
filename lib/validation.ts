export interface EnquiryFormData {
  fullName: string;
  phone: string;
  email: string;
  district: string;
  farmAreaAcres: string;
  cropType: string;
  interest: string;
  message: string;
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryFormData, string>>;

export interface ValidationResult {
  valid: boolean;
  errors: EnquiryFieldErrors;
  normalizedPhone: string;
}

export function sanitizeIndianPhone(raw: string): string {
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateEnquiryForm(data: EnquiryFormData): ValidationResult {
  const errors: EnquiryFieldErrors = {};

  const fullName = data.fullName.trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const normalizedPhone = sanitizeIndianPhone(data.phone);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (starting with 6–9).';
  }

  const email = data.email.trim();
  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Enter a valid email address or leave it blank.';
  }

  if (!data.district.trim()) {
    errors.district = 'Please select or enter your district in Maharashtra.';
  }

  const areaRaw = data.farmAreaAcres.trim();
  if (areaRaw.length > 0) {
    const num = Number(areaRaw);
    if (!Number.isFinite(num) || num <= 0 || num > 5000) {
      errors.farmAreaAcres = 'Enter a valid farm area between 0.1 and 5000 acres.';
    }
  }

  if (!data.interest.trim()) {
    errors.interest = 'Please choose an irrigation product or service.';
  }

  if (data.message.trim().length < 8) {
    errors.message = 'Please share a brief note about your farm requirement (at least 8 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone,
  };
}
