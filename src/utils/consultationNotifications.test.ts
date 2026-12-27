import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO_EMAIL,
  STUDIO_WHATSAPP_NUMBER,
  WEB3FORMS_ENDPOINT,
  getWeb3FormsAccessKey,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  buildDirectWhatsAppUrl,
  buildWeb3FormsPayload,
} from './consultationNotifications';
import type { ConsultationBooking } from '../components/ConsultationSection';

const SAMPLE_BOOKING: ConsultationBooking = {
  id: '1700000000000',
  reference: 'RRS-2026-4821',
  fullName: 'Rohan Deshmukh',
  email: 'rohan@example.com',
  phone: '+91 98765 43210',
  projectType: 'Construction + Interiors Turnkey',
  consultationMode: 'Site Visit',
  areaSqFt: '3200 sq ft',
  budgetRange: '₹25L – ₹50L',
  preferredDate: '2026-12-30',
  preferredTime: '11:30 AM',
  brief: '3BHK plot construction and full interior work in Ranchi.',
  createdAt: '27 Dec 2026',
};

test('constants point to the studio phone, email, and Web3Forms endpoint', () => {
  assert.equal(STUDIO_WHATSAPP_NUMBER, '918235268428');
  assert.equal(STUDIO_EMAIL, 'rrspacedesign@gmail.com');
  assert.equal(WEB3FORMS_ENDPOINT, 'https://api.web3forms.com/submit');
});

test('getWeb3FormsAccessKey returns empty string when env var is unset', () => {
  assert.equal(getWeb3FormsAccessKey(), '');
});

test('buildWhatsAppMessage includes key booking details', () => {
  const msg = buildWhatsAppMessage(SAMPLE_BOOKING);
  assert.match(msg, /RRS-2026-4821/);
  assert.match(msg, /Rohan Deshmukh/);
  assert.match(msg, /\+91 98765 43210/);
  assert.match(msg, /rohan@example\.com/);
  assert.match(msg, /Construction \+ Interiors Turnkey/);
  assert.match(msg, /Site Visit/);
  assert.match(msg, /3200 sq ft/);
  assert.match(msg, /2026-12-30 at 11:30 AM/);
  assert.match(msg, /3BHK plot construction/);
});

test('buildWhatsAppUrl encodes text properly for wa.me', () => {
  const url = buildWhatsAppUrl(SAMPLE_BOOKING);
  assert.ok(url.startsWith('https://wa.me/918235268428?text='));
  const decoded = decodeURIComponent(url.replace('https://wa.me/918235268428?text=', ''));
  assert.equal(decoded, buildWhatsAppMessage(SAMPLE_BOOKING));
});

test('buildDirectWhatsAppUrl creates a valid studio WhatsApp link', () => {
  const url = buildDirectWhatsAppUrl('Hi, need interior quote');
  assert.equal(
    url,
    'https://wa.me/918235268428?text=Hi%2C%20need%20interior%20quote'
  );
});

test('buildWeb3FormsPayload populates access key, metadata, and booking fields', () => {
  const payload = buildWeb3FormsPayload(SAMPLE_BOOKING, 'test-key-123');
  assert.equal(payload.access_key, 'test-key-123');
  assert.equal(payload.from_name, 'RR SPACE DESIGN Website');
  assert.equal(payload.replyto, 'rohan@example.com');
  assert.match(payload.subject, /RRS-2026-4821/);
  assert.match(payload.subject, /Rohan Deshmukh/);
  assert.equal(payload.Reference, 'RRS-2026-4821');
  assert.equal(payload.Name, 'Rohan Deshmukh');
  assert.equal(payload.Phone, '+91 98765 43210');
  assert.equal(payload.Email, 'rohan@example.com');
  assert.equal(payload['Project Scope'], 'Construction + Interiors Turnkey');
  assert.equal(payload['Preferred Date'], '2026-12-30');
  assert.equal(payload['Preferred Time'], '11:30 AM');
});
