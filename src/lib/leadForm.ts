import { getWhatsAppUrl } from '../data/siteConfig';

export interface LeadFormInput {
  name: string;
  businessName?: string;
  email?: string;
  phone: string;
  serviceNeeded: string;
  message?: string;
  sourceLabel: 'Contact Page' | 'Homepage CTA';
}

export interface LeadValidationResult {
  valid: boolean;
  error: string | null;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_REGEX = /^[+\d\s()-]+$/;

export function validateLeadForm(input: LeadFormInput): LeadValidationResult {
  if (input.name.trim().length < 2) {
    return {
      valid: false,
      error: 'Please enter your name.',
    };
  }

  const trimmedPhone = input.phone.trim();
  const digitsOnly = trimmedPhone.replace(/[+\s()-]/g, '');
  if (!trimmedPhone || !PHONE_CHARS_REGEX.test(trimmedPhone) || digitsOnly.length < 7) {
    return {
      valid: false,
      error: 'Please enter a valid phone or WhatsApp number.',
    };
  }

  const trimmedEmail = input.email?.trim() ?? '';
  if (trimmedEmail && !EMAIL_REGEX.test(trimmedEmail)) {
    return {
      valid: false,
      error: 'Please enter a valid email address.',
    };
  }

  return {
    valid: true,
    error: null,
  };
}

export function buildLeadWhatsAppUrl(input: LeadFormInput): string {
  const lines: string[] = [
    `Hi GrowtivAI, I'd like to book a discovery call (${input.sourceLabel}).`,
    `Name: ${input.name.trim()}`,
  ];

  const business = input.businessName?.trim();
  if (business) {
    lines.push(`Business/Brand: ${business}`);
  }

  lines.push(`Phone/WhatsApp: ${input.phone.trim()}`);

  const email = input.email?.trim();
  if (email) {
    lines.push(`Email: ${email}`);
  }

  lines.push(`Service/Interest: ${input.serviceNeeded.trim()}`);

  const message = input.message?.trim();
  if (message) {
    lines.push(`Requirements: ${message}`);
  }

  lines.push(`Source: ${input.sourceLabel}`);

  return getWhatsAppUrl(lines.join('\n'));
}
