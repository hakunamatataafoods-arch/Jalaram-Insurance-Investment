import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import type { AuditServiceGoal } from './ServicesSection';

interface AuditFormSectionProps {
  selectedGoal: AuditServiceGoal;
}

interface SubmittedLead {
  fullName: string;
  whatsapp: string;
  city: string;
  lookingFor: string;
  monthlyCapacity: string;
  submittedAt: string;
}

const STORAGE_KEY = 'jay_jalaram_last_audit_request';

const SERVICE_OPTIONS: AuditServiceGoal[] = [
  'Start Mutual Fund SIP',
  'Term Life Insurance',
  'Health Insurance',
  'Vehicle Insurance',
  'Review Existing Policies',
  'Retirement Planning',
];

export function AuditFormSection({ selectedGoal }: AuditFormSectionProps) {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('');
  const [lookingFor, setLookingFor] = useState<AuditServiceGoal>(selectedGoal);
  const [monthlyCapacity, setMonthlyCapacity] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedLead | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SubmittedLead) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    setLookingFor(selectedGoal);
  }, [selectedGoal]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const digitsOnly = whatsapp.replace(/\D/g, '');
    const normalizedPhone =
      digitsOnly.length === 12 && digitsOnly.startsWith('91') ? digitsOnly.slice(2) : digitsOnly;

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      setError('Please enter a valid 10-digit Indian WhatsApp number.');
      return;
    }
    if (city.trim().length < 2) {
      setError('Please enter your city.');
      return;
    }

    const lead: SubmittedLead = {
      fullName: trimmedName,
      whatsapp: normalizedPhone,
      city: city.trim(),
      lookingFor,
      monthlyCapacity: monthlyCapacity.trim() || 'Not specified',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lead));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setSubmitted(lead);
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setSubmitted(null);
    setFullName('');
    setWhatsapp('');
    setCity('');
    setMonthlyCapacity('');
    setError(null);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Namaste Manish ji, I would like to schedule a Free 15-Minute Portfolio & Policy Audit.'
  );

  const submittedWhatsAppUrl = submitted
    ? buildWhatsAppUrl(
        `Namaste Manish ji, my name is ${submitted.fullName} from ${submitted.city}. I requested a Free 15-Min Portfolio & Policy Audit for "${submitted.lookingFor}" (Monthly saving capacity: ${submitted.monthlyCapacity}). My WhatsApp number is ${submitted.whatsapp}.`
      )
    : directWhatsAppUrl;

  return (
    <section
      id="audit-form"
      className="py-14 sm:py-20 bg-white border-t border-[#E6E0D4] scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#15803D]">
            Free 15-Minute Portfolio &amp; Policy Audit
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight">
            Get a clear second opinion on your{' '}
            <em className="italic font-medium text-[#2D246B]">SIPs &amp; policies</em>
          </h2>
          <p className="mt-3 text-base text-[#52525B] leading-relaxed">
            Share a few quick details and we will reach out on WhatsApp to schedule a relaxed,
            no-pressure 15-minute review call.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Lead Capture Form */}
          <div className="lg:col-span-7 bg-[#FAF7F0] border border-[#E6E0D4] rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
            {submitted ? (
              <div className="bg-white border border-[#15803D]/30 rounded-2xl p-6 sm:p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#F0FDF4] text-[#15803D] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#18181B]">
                  Audit request saved for {submitted.fullName}
                </h3>
                <p className="text-sm sm:text-base text-[#52525B] max-w-md mx-auto leading-relaxed">
                  We have noted your interest in{' '}
                  <strong className="text-[#18181B]">{submitted.lookingFor}</strong> ({submitted.city}
                  ). Click below to send your request directly to{' '}
                  <strong className="text-[#18181B]">{BRAND_CONFIG.founderName}</strong> on WhatsApp
                  for fastest scheduling.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={submittedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#15803D] text-white text-sm font-semibold hover:bg-[#166534] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send Details on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border border-[#E6E0D4] bg-white text-sm font-medium text-[#52525B] hover:text-[#18181B] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {error && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="audit-fullname"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Full Name <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="audit-fullname"
                      type="text"
                      required
                      placeholder="e.g. Rajesh Patel"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6E0D4] text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus:outline-none focus:border-[#2D246B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="audit-whatsapp"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      WhatsApp Number <span className="text-[#D97706]">*</span>
                    </label>
                    <div className="flex items-center bg-white border border-[#E6E0D4] rounded-xl focus-within:border-[#2D246B] overflow-hidden">
                      <span className="px-3 py-3 text-sm font-semibold text-[#52525B] bg-[#FAF7F0] border-r border-[#E6E0D4] tabular-nums">
                        +91
                      </span>
                      <input
                        id="audit-whatsapp"
                        type="tel"
                        inputMode="numeric"
                        required
                        placeholder="98XXXXXXXX"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full px-3.5 py-3 text-sm text-[#18181B] placeholder:text-[#52525B]/60 tabular-nums focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="audit-city"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      City <span className="text-[#D97706]">*</span>
                    </label>
                    <input
                      id="audit-city"
                      type="text"
                      required
                      placeholder="e.g. Ahmedabad, Surat, Mumbai"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6E0D4] text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus:outline-none focus:border-[#2D246B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="audit-looking-for"
                      className="block text-sm font-semibold text-[#18181B] mb-1.5"
                    >
                      Looking For
                    </label>
                    <select
                      id="audit-looking-for"
                      value={lookingFor}
                      onChange={(e) => setLookingFor(e.target.value as AuditServiceGoal)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6E0D4] text-sm text-[#18181B] focus:outline-none focus:border-[#2D246B]"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="audit-capacity"
                    className="block text-sm font-semibold text-[#18181B] mb-1.5"
                  >
                    Monthly Saving Capacity{' '}
                    <span className="text-xs font-normal text-[#52525B]">(Optional)</span>
                  </label>
                  <input
                    id="audit-capacity"
                    type="text"
                    placeholder="e.g. ₹10,000 – ₹25,000 / month"
                    value={monthlyCapacity}
                    onChange={(e) => setMonthlyCapacity(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#E6E0D4] text-sm text-[#18181B] placeholder:text-[#52525B]/60 focus:outline-none focus:border-[#2D246B]"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {['₹5k – ₹10k/mo', '₹10k – ₹25k/mo', '₹25k – ₹50k/mo', '₹50k+/mo'].map(
                      (preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setMonthlyCapacity(preset)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                            monthlyCapacity === preset
                              ? 'bg-[#2D246B] text-white border-[#2D246B]'
                              : 'bg-white text-[#52525B] border-[#E6E0D4] hover:border-[#2D246B]'
                          }`}
                        >
                          {preset}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#2D246B] text-[#FAF7F0] text-sm sm:text-base font-semibold hover:bg-[#231B54] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D246B]"
                >
                  Request Free 15-Min Call
                </button>

                <p className="text-xs text-[#52525B] text-center">
                  Zero spam. Your details are strictly confidential and never shared with third-party
                  telemarketers.
                </p>
              </form>
            )}
          </div>

          {/* Right: Direct Contact Card */}
          <div className="lg:col-span-5 bg-[#FAF7F0] border border-[#E6E0D4] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#D97706]">Prefer Direct Chat?</p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#18181B]">
                Connect with {BRAND_CONFIG.founderName}
              </h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Send a quick message on WhatsApp or follow our daily educational posts on Instagram.
              </p>

              {/* Direct WhatsApp Highlight Card */}
              <div className="mt-6 bg-white border border-[#E6E0D4] rounded-xl p-5 flex items-center gap-4">
                {/* Clean geometric QR motif */}
                <div
                  aria-hidden="true"
                  className="w-16 h-16 rounded-lg bg-[#FAF7F0] border border-[#E6E0D4] p-2 shrink-0 flex items-center justify-center"
                >
                  <svg viewBox="0 0 32 32" className="w-full h-full text-[#2D246B]">
                    <rect x="2" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    <rect x="5" y="5" width="4" height="4" fill="currentColor" />
                    <rect x="20" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    <rect x="23" y="5" width="4" height="4" fill="currentColor" />
                    <rect x="2" y="20" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    <rect x="5" y="23" width="4" height="4" fill="currentColor" />
                    <path d="M15 4h2v6h-2zm0 9h4v4h-4zm5 6h4v4h-4zm6-4h4v2h-4zm-11 8h4v4h-4zm9 5h5v2h-5z" fill="currentColor" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#18181B]">Direct WhatsApp Consultation</p>
                  <p className="text-xs text-[#52525B] mt-0.5">
                    Fastest response for SIPs &amp; policy checks
                  </p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open WhatsApp Chat →</span>
                  </a>
                </div>
              </div>

              {/* Contact details */}
              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-center gap-3 text-[#18181B]">
                  <Phone className="w-4 h-4 text-[#2D246B] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums font-medium">{BRAND_CONFIG.phoneDisplay}</span>
                </li>
                <li className="flex items-center gap-3 text-[#18181B]">
                  <Mail className="w-4 h-4 text-[#2D246B] shrink-0" aria-hidden="true" />
                  <span className="font-medium break-all">{BRAND_CONFIG.email}</span>
                </li>
                <li className="flex items-center gap-3 text-[#52525B]">
                  <Clock className="w-4 h-4 text-[#2D246B] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONFIG.officeHours}</span>
                </li>
                <li className="flex items-start gap-3 text-[#52525B]">
                  <MapPin className="w-4 h-4 text-[#2D246B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{BRAND_CONFIG.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                  <a
                    href={BRAND_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#2D246B] hover:underline"
                  >
                    {BRAND_CONFIG.instagramHandle}
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E6E0D4] text-xs text-[#52525B]">
              Languages supported: English · Hindi · Gujarati
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
