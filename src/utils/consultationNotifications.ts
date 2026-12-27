import type { ConsultationBooking } from '../components/ConsultationSection';

export const STUDIO_WHATSAPP_NUMBER = '918235268428';
export const STUDIO_EMAIL = 'rajeev8235eev@gmail.com';
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${STUDIO_EMAIL}`;

export function buildWhatsAppMessage(booking: ConsultationBooking): string {
  const lines = [
    'Hello RR SPACE DESIGN,',
    'I would like to confirm my consultation request:',
    '',
    `Ref: ${booking.reference}`,
    `Name: ${booking.fullName}`,
    `Phone: ${booking.phone}`,
    `Email: ${booking.email}`,
    `Project: ${booking.projectType}`,
    `Format: ${booking.consultationMode}`,
    `Area: ${booking.areaSqFt}`,
    `Budget: ${booking.budgetRange}`,
    `Preferred Slot: ${booking.preferredDate} at ${booking.preferredTime}`,
    `Brief: ${booking.brief}`,
  ];
  return lines.join('\n');
}

export function buildWhatsAppUrl(booking: ConsultationBooking): string {
  const encoded = encodeURIComponent(buildWhatsAppMessage(booking));
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildDirectWhatsAppUrl(
  message = 'Hello RR SPACE DESIGN, I would like to discuss a project.'
): string {
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildFormSubmitPayload(booking: ConsultationBooking): Record<string, string> {
  return {
    _subject: `New Consultation Request (${booking.reference}) — ${booking.fullName}`,
    _template: 'table',
    _captcha: 'false',
    _replyto: booking.email,
    Reference: booking.reference,
    Name: booking.fullName,
    Phone: booking.phone,
    Email: booking.email,
    'Project Scope': booking.projectType,
    'Meeting Format': booking.consultationMode,
    'Approximate Area': booking.areaSqFt,
    'Estimated Budget': booking.budgetRange,
    'Preferred Date': booking.preferredDate,
    'Preferred Time': booking.preferredTime,
    'Project Brief': booking.brief,
  };
}
