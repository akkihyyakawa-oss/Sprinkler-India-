import React from 'react';
import type { Metadata } from 'next';
import ContactContent from '@/components/ContactContent';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact The Sprinkler India in Maharashtra for drip irrigation systems, sprinkler sets, HDPE/PVC pipes, filtration, and farm quotations via phone, WhatsApp, or online enquiry.',
};

export default function ContactPage() {
  return <ContactContent />;
}
