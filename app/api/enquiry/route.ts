import { NextRequest, NextResponse } from 'next/server';
import { validateEnquiryForm, type EnquiryFormData } from '@/lib/validation';
import { buildWhatsAppUrl } from '@/lib/irrigation-planner';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<EnquiryFormData> & {
      selectedProducts?: { name: string; sku: string; qty: number }[];
    };

    const formData: EnquiryFormData = {
      fullName: String(body.fullName ?? ''),
      phone: String(body.phone ?? ''),
      email: String(body.email ?? ''),
      district: String(body.district ?? ''),
      farmAreaAcres: String(body.farmAreaAcres ?? ''),
      cropType: String(body.cropType ?? ''),
      interest: String(body.interest ?? ''),
      message: String(body.message ?? ''),
    };

    const validation = validateEnquiryForm(formData);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          errors: validation.errors,
          message: 'Please review the highlighted fields and try again.',
        },
        { status: 400 }
      );
    }

    const now = new Date();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `SI-${now.getFullYear()}-${randomSuffix}`;

    const productLines =
      Array.isArray(body.selectedProducts) && body.selectedProducts.length > 0
        ? [
            '',
            'Shortlisted Products:',
            ...body.selectedProducts.map((p) => `- ${p.name} (${p.sku}) × ${p.qty}`),
          ]
        : [];

    const whatsappSummary = [
      `Hello The Sprinkler India, I submitted enquiry ${referenceId}.`,
      `Name: ${formData.fullName.trim()}`,
      `Mobile: +91 ${validation.normalizedPhone}`,
      `District: ${formData.district.trim()}, Maharashtra`,
      formData.farmAreaAcres.trim() ? `Farm Area: ${formData.farmAreaAcres.trim()} Acres` : '',
      formData.cropType.trim() ? `Crop: ${formData.cropType.trim()}` : '',
      `Requirement: ${formData.interest.trim()}`,
      `Notes: ${formData.message.trim()}`,
      ...productLines,
    ]
      .filter(Boolean)
      .join('\n');

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: now.toISOString(),
        normalizedPhone: validation.normalizedPhone,
        whatsappUrl: buildWhatsAppUrl(whatsappSummary),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
