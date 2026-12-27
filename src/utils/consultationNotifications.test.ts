import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO_EMAIL,
  STUDIO_WHATSAPP_NUMBER,
  FORMSUBMIT_ENDPOINT,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  buildDirectWhatsAppUrl,
  buildFormSubmitPayload,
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

test('constants point to the studio phone and email', () => {
  assert.equal(STUDIO_WHATSAPP_NUMBER, '918235268428');
  assert.equal(STUDIO_EMAIL, 'rajeev8235eev@gmail.com');
  assert.equal(FORMSUBMIT_ENDPOINT, 'https://formsubmit.co/ajax/rajeev8235eev@gmail.com');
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

test('buildFormSubmitPayload populates email metadata and all fields', () => {
  const payload = buildFormSubmitPayload(SAMPLE_BOOKING);
  assert.equal(payload._replyto, 'rohan@example.com');
  assert.equal(payload._template, 'table');
  assert.equal(payload._captcha, 'false');
  assert.match(payload._subject, /RRS-2026-4821/);
  assert.match(payload._subject, /Rohan Deshmukh/);
  assert.equal(payload.Reference, 'RRS-2026-4821');
  assert.equal(payload.Name, 'Rohan Deshmukh');
  assert.equal(payload.Phone, '+91 98765 43210');
  assert.equal(payload.Email, 'rohan@example.com');
  assert.equal(payload['Project Scope'], 'Construction + Interiors Turnkey');
  assert.equal(payload['Preferred Date'], '2026-12-30');
  assert.equal(payload['Preferred Time'], '11:30 AM');
});
