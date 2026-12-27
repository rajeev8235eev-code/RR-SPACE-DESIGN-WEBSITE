import { useState, useEffect, type FormEvent } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Trash2,
  Calendar,
  ArrowRight,
  MessageCircle,
  Loader2,
  Mail,
} from 'lucide-react';
import {
  PROJECT_TYPES,
  CONSULTATION_MODES,
  TIME_SLOTS,
  BUDGET_RANGES,
} from '../data/studioData';
import {
  WEB3FORMS_ENDPOINT,
  STUDIO_EMAIL,
  getWeb3FormsAccessKey,
  buildWeb3FormsPayload,
  buildWhatsAppUrl,
  buildDirectWhatsAppUrl,
} from '../utils/consultationNotifications';

export interface ConsultationBooking {
  id: string;
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  consultationMode: string;
  areaSqFt: string;
  budgetRange: string;
  preferredDate: string;
  preferredTime: string;
  brief: string;
  createdAt: string;
}

interface ConsultationSectionProps {
  prefillType: string | null;
  prefillNote: string | null;
  onClearPrefill: () => void;
}

const STORAGE_KEY = 'rr_space_consultations_v1';

function getMinDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function loadSavedBookings(): ConsultationBooking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ConsultationSection({
  prefillType,
  prefillNote,
  onClearPrefill,
}: ConsultationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[2]);
  const [consultationMode, setConsultationMode] = useState(CONSULTATION_MODES[0]);
  const [areaSqFt, setAreaSqFt] = useState('');
  const [budgetRange, setBudgetRange] = useState(BUDGET_RANGES[2]);
  const [preferredDate, setPreferredDate] = useState(getMinDate());
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[1]);
  const [brief, setBrief] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [submittedBooking, setSubmittedBooking] = useState<ConsultationBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<ConsultationBooking[]>(loadSavedBookings);
  const [showSavedPanel, setShowSavedPanel] = useState(false);

  useEffect(() => {
    if (prefillType && PROJECT_TYPES.includes(prefillType)) {
      setProjectType(prefillType);
      setSubmittedBooking(null);
    }
    if (prefillNote) {
      setBrief(prefillNote);
      setSubmittedBooking(null);
    }
    if (prefillType || prefillNote) {
      onClearPrefill();
    }
  }, [prefillType, prefillNote, onClearPrefill]);

  const persistBookings = (items: ConsultationBooking[]) => {
    setSavedBookings(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable or full; UI keeps state for this session.
    }
  };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.phone = 'Please enter a phone number with at least 10 digits.';
    }
    if (!preferredDate) {
      next.preferredDate = 'Please select a preferred date.';
    }
    if (!brief.trim() || brief.trim().length < 10) {
      next.brief = 'Share a short project note (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const booking: ConsultationBooking = {
      id: `${Date.now()}`,
      reference: `RRS-${year}-${randomDigits}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      projectType,
      consultationMode,
      areaSqFt: areaSqFt.trim() ? `${areaSqFt.trim()} sq ft` : 'To be measured',
      budgetRange,
      preferredDate,
      preferredTime,
      brief: brief.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [booking, ...savedBookings];
    persistBookings(updated);
    setSubmittedBooking(booking);
    setErrors({});
    const accessKey = getWeb3FormsAccessKey();
    if (!accessKey) {
      setEmailStatus('error');
      return;
    }

    setIsSubmitting(true);
    setEmailStatus('sending');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(buildWeb3FormsPayload(booking, accessKey)),
      });

      if (!response.ok) {
        setEmailStatus('error');
        return;
      }

      const data = await response.json().catch(() => null);
      const isSuccess =
        data && (data.success === true || data.success === 'true');
      setEmailStatus(isSuccess ? 'sent' : 'error');
    } catch {
      setEmailStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedBooking(null);
    setEmailStatus('idle');
    setFullName('');
    setEmail('');
    setPhone('');
    setAreaSqFt('');
    setBrief('');
    setErrors({});
  };

  const handleDeleteBooking = (id: string) => {
    const updated = savedBookings.filter((b) => b.id !== id);
    persistBookings(updated);
    if (submittedBooking?.id === id) {
      setSubmittedBooking(null);
    }
  };

  return (
    <section
      id="consultation"
      className="bg-[#ECECE7] border-t border-[#DCDBD4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Studio Consultation Overview */}
          <div className="lg:col-span-5">
            <p className="text-[12px] tracking-[0.06em] text-[#52565E] mb-3">
              Client Consultation · Rajeev Ram Space Design
            </p>
            <h2 className="font-display-editorial text-[34px] md:text-[44px] leading-[1.08] font-medium text-[#141517] text-balance-headline mb-5">
              Start a conversation about your space.
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#52565E] mb-10 max-w-md">
              Whether you are breaking ground on a new residence, mid-construction, or planning a complete interior renovation, book a focused 45-minute session directly with our design team.
            </p>

            {/* 3-Step Process */}
            <div className="space-y-6 pb-10 border-b border-[#D2D1C9]">
              {[
                {
                  step: '01',
                  title: 'Share Site & Scope',
                  desc: 'Tell us your location, approximate area, and whether you need architecture, construction, or interiors.',
                },
                {
                  step: '02',
                  title: 'Initial Site or Studio Review',
                  desc: 'Meet Rajeev Ram to review layout opportunities, material directions, and realistic budget phasing.',
                },
                {
                  step: '03',
                  title: 'Proposal & Schedule',
                  desc: 'Receive a clear scope breakdown, fee structure, and milestone timeline within 5 working days.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="tabular-nums-mono text-[12px] font-medium text-[#1F3A34] pt-0.5 shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#141517] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-[1.6] text-[#52565E]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Contact Details */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 text-[13px]">
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Email (Gmail)</dt>
                <dd>
                  <a
                    href="mailto:rajeev8235eev@gmail.com"
                    className="font-medium text-[#141517] hover:text-[#1F3A34] transition-colors break-all"
                  >
                    rajeev8235eev@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Mobile</dt>
                <dd>
                  <a
                    href="tel:+918235268428"
                    className="tabular-nums-mono font-medium text-[#141517] hover:text-[#1F3A34] transition-colors"
                  >
                    +91 82352 68428
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Website</dt>
                <dd className="font-medium text-[#141517]">RRSPACEDESIGN.COM</dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">WhatsApp</dt>
                <dd>
                  <a
                    href={buildDirectWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[#1F3A34] hover:underline underline-offset-4 transition-colors"
                  >
                    <MessageCircle size={14} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Consultation Hours</dt>
                <dd className="text-[#141517]">Mon – Sat, 10:00 AM – 6:30 PM</dd>
              </div>
              <div>
                <dt className="text-[#6C7077] text-[12px] mb-1">Saved Requests</dt>
                <dd>
                  <button
                    type="button"
                    onClick={() => setShowSavedPanel((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#1F3A34] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <Calendar size={14} />
                    <span>
                      {showSavedPanel ? 'Hide Requests' : `View My Requests (${savedBookings.length})`}
                    </span>
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Booking Form or Confirmation */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCDBD4] rounded-[6px] p-6 md:p-10">
            {showSavedPanel ? (
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#DCDBD4] mb-6">
                  <div>
                    <h3 className="text-[20px] font-semibold text-[#141517]">
                      Your Submitted Consultations
                    </h3>
                    <p className="text-[13px] text-[#52565E] mt-0.5">
                      Stored locally in your browser for quick reference.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSavedPanel(false)}
                    className="px-4 py-2 text-[13px] font-medium text-[#141517] bg-[#ECECE7] hover:bg-[#DFDFD9] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Back to Form
                  </button>
                </div>

                {savedBookings.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-[15px] font-medium text-[#141517] mb-1">
                      No consultation requests yet
                    </p>
                    <p className="text-[13px] text-[#52565E]">
                      Submit the booking form to keep your appointment reference here.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E5E4DE]">
                    {savedBookings.map((booking) => (
                      <li key={booking.id} className="py-5 first:pt-0 last:pb-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#52565E]">
                              <span className="tabular-nums-mono font-medium text-[#1F3A34]">
                                {booking.reference}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{booking.projectType}</span>
                              <span aria-hidden="true">·</span>
                              <span>{booking.consultationMode}</span>
                            </div>
                            <p className="text-[15px] font-semibold text-[#141517]">
                              {booking.fullName}
                            </p>
                            <p className="text-[13px] text-[#52565E]">
                              {booking.preferredDate} at {booking.preferredTime} · {booking.areaSqFt} · {booking.budgetRange}
                            </p>
                            <p className="text-[13px] text-[#6C7077] pt-1">
                              {booking.brief}
                            </p>
                            <div className="pt-2">
                              <a
                                href={buildWhatsAppUrl(booking)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1F3A34] hover:underline underline-offset-4"
                              >
                                <MessageCircle size={13} />
                                <span>Send on WhatsApp</span>
                              </a>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteBooking(booking.id)}
                            aria-label={`Remove booking ${booking.reference}`}
                            className="inline-flex items-center justify-center w-9 h-9 text-[#6C7077] hover:text-[#B91C1C] hover:bg-[#FEE2E2]/50 rounded-[4px] transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : submittedBooking ? (
              <div className="py-4">
                <div className="flex items-center gap-3 text-[#1F3A34] mb-4">
                  <CheckCircle2 size={24} strokeWidth={1.75} />
                  <span className="text-[13px] font-semibold tracking-wide">
                    Consultation Request Confirmed
                  </span>
                </div>
                <h3 className="font-display-editorial text-[32px] leading-[1.15] font-medium text-[#141517] mb-3">
                  Thank you, {submittedBooking.fullName}.
                </h3>
                <p className="text-[14px] leading-[1.65] text-[#52565E] mb-8">
                  Your consultation request has been recorded under reference{' '}
                  <span className="tabular-nums-mono font-medium text-[#141517]">
                    {submittedBooking.reference}
                  </span>
                  . Our team will reach out to confirm exact studio or site arrival details.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-6 border-y border-[#E5E4DE] text-[13px] mb-8">
                  <div>
                    <dt className="text-[#6C7077] text-[12px] mb-1">Project Type</dt>
                    <dd className="font-medium text-[#141517]">{submittedBooking.projectType}</dd>
                  </div>
                  <div>
                    <dt className="text-[#6C7077] text-[12px] mb-1">Format</dt>
                    <dd className="font-medium text-[#141517]">{submittedBooking.consultationMode}</dd>
                  </div>
                  <div>
                    <dt className="text-[#6C7077] text-[12px] mb-1">Requested Slot</dt>
                    <dd className="tabular-nums-mono font-medium text-[#141517]">
                      {submittedBooking.preferredDate} · {submittedBooking.preferredTime}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#6C7077] text-[12px] mb-1">Area &amp; Budget</dt>
                    <dd className="font-medium text-[#141517]">
                      {submittedBooking.areaSqFt} · {submittedBooking.budgetRange}
                    </dd>
                  </div>
                </dl>

                <div className="mb-6 rounded-[4px] border border-[#D2D1C9] bg-[#F9F9F7] p-4 text-[13px]">
                  {emailStatus === 'sending' && (
                    <p className="flex items-center gap-2 text-[#52565E]">
                      <Loader2 size={15} className="animate-spin shrink-0" />
                      <span>Sending booking details to {STUDIO_EMAIL}...</span>
                    </p>
                  )}
                  {emailStatus === 'sent' && (
                    <p className="flex items-center gap-2 text-[#1F3A34] font-medium">
                      <Mail size={15} className="shrink-0" />
                      <span>Sent to {STUDIO_EMAIL}. Tap below to also notify us on WhatsApp.</span>
                    </p>
                  )}
                  {emailStatus === 'error' && (
                    <p className="flex items-center gap-2 text-[#9A3412]">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>
                        Could not send email automatically right now. Please tap below to send your details on WhatsApp.
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedBooking)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-[14px] font-medium text-[#F5F5F2] bg-[#1F3A34] hover:bg-[#172B27] rounded-[4px] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle size={16} />
                    <span>Send Details on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="min-h-[44px] px-5 py-2.5 text-[13px] font-medium text-[#141517] bg-[#ECECE7] hover:bg-[#DFDFD9] rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Book Another Session
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSavedPanel(true)}
                    className="min-h-[44px] px-5 py-2.5 text-[13px] font-medium text-[#141517] bg-[#ECECE7] hover:bg-[#DFDFD9] rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    View Saved Requests ({savedBookings.length})
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="pb-4 border-b border-[#E5E4DE]">
                  <h3 className="text-[19px] font-semibold text-[#141517]">
                    Book a Consultation
                  </h3>
                  <p className="text-[13px] text-[#52565E] mt-1">
                    Fields marked with * are required.
                  </p>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-[13px] font-medium text-[#141517] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                      }}
                      placeholder="e.g. Rohan Deshmukh"
                      className={`w-full h-11 px-3.5 text-[14px] text-[#141517] bg-[#F9F9F7] border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors ${
                        errors.fullName ? 'border-[#B91C1C]' : 'border-[#D2D1C9]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle size={13} />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-[13px] font-medium text-[#141517] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="client-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      placeholder="name@example.com"
                      className={`w-full h-11 px-3.5 text-[14px] text-[#141517] bg-[#F9F9F7] border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors ${
                        errors.email ? 'border-[#B91C1C]' : 'border-[#D2D1C9]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle size={13} />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone & Area */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-[13px] font-medium text-[#141517] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                      }}
                      placeholder="+91 98XXX XXXXX"
                      className={`w-full h-11 px-3.5 text-[14px] text-[#141517] bg-[#F9F9F7] border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors ${
                        errors.phone ? 'border-[#B91C1C]' : 'border-[#D2D1C9]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle size={13} />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="site-area"
                      className="block text-[13px] font-medium text-[#141517] mb-1.5"
                    >
                      Approximate Site Area (sq ft)
                    </label>
                    <input
                      id="site-area"
                      type="number"
                      min="100"
                      step="50"
                      value={areaSqFt}
                      onChange={(e) => setAreaSqFt(e.target.value)}
                      placeholder="e.g. 3200"
                      className="tabular-nums-mono w-full h-11 px-3.5 text-[14px] text-[#141517] bg-[#F9F9F7] border border-[#D2D1C9] rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors"
                    />
                  </div>
                </div>

                {/* Project Type & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="project-type"
                      className="block text-[13px] font-medium text-[#141517] mb-1.5"
                    >
                      Project Scope
                    </label>
                    <select
                      id="project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full h-11 px-3 text-[14px] text-[#141517] bg-[#F9F9F7] border border-[#D2D1C9] rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="budget-range"
                      className="block text-[13px] font-medium text-[#141517] mb-1.5"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="budget-range"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full h-11 px-3 text-[14px] text-[#141517] bg-[#F9F9F7] border border-[#D2D1C9] rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors"
                    >
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Consultation Mode & Preferred Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <span className="block text-[13px] font-medium text-[#141517] mb-1.5">
                      Meeting Format
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#ECECE7] rounded-[4px]">
                      {CONSULTATION_MODES.map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setConsultationMode(mode)}
                          className={`min-h-[36px] px-2 text-[12px] font-medium rounded-[3px] transition-colors whitespace-nowrap cursor-pointer ${
                            consultationMode === mode
                              ? 'bg-[#FFFFFF] text-[#141517] shadow-xs'
                              : 'text-[#52565E] hover:text-[#141517]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-[13px] font-medium text-[#141517] mb-1.5"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      min={getMinDate()}
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.preferredDate) {
                          setErrors((prev) => ({ ...prev, preferredDate: '' }));
                        }
                      }}
                      className={`tabular-nums-mono w-full h-11 px-3.5 text-[14px] text-[#141517] bg-[#F9F9F7] border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors ${
                        errors.preferredDate ? 'border-[#B91C1C]' : 'border-[#D2D1C9]'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                        <AlertCircle size={13} />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Preferred Time Slot */}
                <div>
                  <span className="block text-[13px] font-medium text-[#141517] mb-2">
                    Preferred Time Slot
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`tabular-nums-mono min-h-[40px] px-4 text-[12px] font-medium border rounded-[4px] transition-colors whitespace-nowrap cursor-pointer ${
                          preferredTime === slot
                            ? 'bg-[#141517] text-[#F5F5F2] border-[#141517]'
                            : 'bg-[#F9F9F7] text-[#141517] border-[#D2D1C9] hover:border-[#141517]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Brief */}
                <div>
                  <label
                    htmlFor="project-brief"
                    className="block text-[13px] font-medium text-[#141517] mb-1.5"
                  >
                    Project Brief &amp; Site Location *
                  </label>
                  <textarea
                    id="project-brief"
                    rows={3}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (errors.brief) setErrors((prev) => ({ ...prev, brief: '' }));
                    }}
                    placeholder="Share your plot or apartment location, current construction stage, and desired timeline."
                    className={`w-full px-3.5 py-3 text-[14px] leading-[1.55] text-[#141517] bg-[#F9F9F7] border rounded-[4px] focus:outline-none focus:ring-2 focus:ring-[#1F3A34] focus:border-[#1F3A34] transition-colors resize-y ${
                      errors.brief ? 'border-[#B91C1C]' : 'border-[#D2D1C9]'
                    }`}
                  />
                  {errors.brief && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]">
                      <AlertCircle size={13} />
                      <span>{errors.brief}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-[#6C7077]">
                    No fee for the initial 45-minute scope review. Details go to email &amp; WhatsApp.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 text-[14px] font-medium text-[#F5F5F2] bg-[#1F3A34] hover:bg-[#172B27] disabled:opacity-70 rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A34]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm Consultation</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
