import type { TechCategoryId, TechItem } from '../data/technologies';

export interface ExternalLinkResolution {
  isPlaceholder: boolean;
  href: string | null;
  displayLabel: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  scope: string;
  message: string;
}

export interface InquiryValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof InquiryFormData, string>>;
}

export interface SectionPosition {
  id: string;
  top: number;
  height: number;
}

export function filterTechnologies(
  items: TechItem[],
  category: TechCategoryId,
): TechItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function resolveExternalLink(
  url: string | null | undefined,
  fallbackLabel: string,
): ExternalLinkResolution {
  if (!url) {
    return {
      isPlaceholder: true,
      href: null,
      displayLabel: fallbackLabel,
    };
  }

  const trimmed = url.trim();
  const isValidProtocol =
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:');

  if (!isValidProtocol || trimmed.length < 10) {
    return {
      isPlaceholder: true,
      href: null,
      displayLabel: fallbackLabel,
    };
  }

  return {
    isPlaceholder: false,
    href: trimmed,
    displayLabel: fallbackLabel,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiryForm(data: InquiryFormData): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, string>> = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!data.email.trim() || !EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!data.scope.trim()) {
    errors.scope = 'Please select a project focus.';
  }

  if (!data.message.trim() || data.message.trim().length < 12) {
    errors.message = 'Please share a brief overview (at least 12 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildInquiryPlainText(data: InquiryFormData): string {
  return [
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Project Focus: ${data.scope.trim()}`,
    '',
    'Project Brief:',
    data.message.trim(),
  ].join('\n');
}

export function buildMailtoHref(recipientEmail: string, data: InquiryFormData): string {
  const subject = `[Portfolio Inquiry] ${data.scope.trim()} — ${data.name.trim()}`;
  const body = buildInquiryPlainText(data);
  return `mailto:${encodeURIComponent(recipientEmail.trim())}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getActiveSectionId(
  sections: SectionPosition[],
  scrollY: number,
  offset = 180,
): string {
  if (sections.length === 0) {
    return 'home';
  }

  const probe = scrollY + offset;
  let active = sections[0].id;

  for (const section of sections) {
    if (probe >= section.top) {
      active = section.id;
    }
  }

  return active;
}

export function generateCvPlainText(params: {
  name: string;
  roleLine: string;
  positioning: string;
  email: string;
  coreSkills: string[];
  learningSkills: string[];
  services: string[];
}): string {
  return [
    `${params.name.toUpperCase()}`,
    params.roleLine,
    `Email: ${params.email}`,
    '',
    'PROFILE',
    params.positioning,
    '',
    'CORE CAPABILITIES',
    params.coreSkills.join(' · '),
    '',
    'ACTIVELY EXPANDING',
    params.learningSkills.join(' · '),
    '',
    'SERVICES OFFERED',
    ...params.services.map((service) => `- ${service}`),
    '',
    'NOTE: Replace this generated template with your finalized PDF resume in public/cv/ and update SITE_PROFILE.cvConfig.pdfUrl in src/data/profile.ts.',
  ].join('\n');
}
