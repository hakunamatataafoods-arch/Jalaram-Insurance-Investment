import { useState } from 'react';
import { CheckCircle2, MapPin, User } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const VALUES = [
  {
    title: 'Honest policy audits first',
    body: 'If your existing term or health plan is already strong, we tell you clearly—never pushing a new policy just for commission.',
  },
  {
    title: 'Handholding through market cycles',
    body: 'Staying invested during a 15% market dip matters more than picking last year’s top fund. We stay a WhatsApp message away.',
  },
  {
    title: 'Dedicated claim-time support',
    body: 'Insurance is tested at claim time. We keep documentation organized so your family never struggles during a medical or life event.',
  },
];

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-14 sm:py-20 bg-white border-y border-[#E6E0D4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Founder Portrait + Credentials Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-[#FAF7F0] border border-[#E6E0D4] rounded-2xl p-4 sm:p-5 h-full flex flex-col justify-between">
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] bg-[#E6E0D4]/50">
                {!imgError ? (
                  <img
                    src={BRAND_CONFIG.founderPhoto}
                    alt={`${BRAND_CONFIG.founderName}, Founder of ${BRAND_CONFIG.brandName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF7F0] to-[#E6E0D4]">
                    <User className="w-12 h-12 text-[#2D246B] mb-2" aria-hidden="true" />
                    <p className="font-serif text-lg font-semibold text-[#18181B]">
                      {BRAND_CONFIG.founderName}
                    </p>
                    <p className="text-xs text-[#52525B]">{BRAND_CONFIG.founderTitle}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-[#E6E0D4] space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#18181B]">
                      {BRAND_CONFIG.founderName}
                    </h3>
                    <p className="text-xs text-[#52525B]">{BRAND_CONFIG.founderTitle}</p>
                  </div>
                  <img
                    src={BRAND_CONFIG.logoUrl}
                    alt={`${BRAND_CONFIG.brandName} emblem`}
                    className="h-12 w-auto object-contain shrink-0"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-[#52525B]">
                  <div className="bg-white border border-[#E6E0D4] rounded-lg px-3 py-2">
                    <span className="block text-[11px] text-[#52525B]">AMFI ARN</span>
                    <span className="font-semibold text-[#18181B] tabular-nums">
                      {BRAND_CONFIG.amfiArn}
                    </span>
                  </div>
                  <div className="bg-white border border-[#E6E0D4] rounded-lg px-3 py-2">
                    <span className="block text-[11px] text-[#52525B]">IRDAI Code</span>
                    <span className="font-semibold text-[#18181B] tabular-nums">
                      {BRAND_CONFIG.irdaiCode}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 text-xs text-[#52525B] pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#2D246B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#18181B]">
                      {BRAND_CONFIG.city} · Pan-India
                    </strong>
                    <span className="block mt-0.5 leading-relaxed">{BRAND_CONFIG.address}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story & Values */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#D97706]">About Jay Jalaram</p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#18181B] tracking-tight">
              Building a secure future,{' '}
              <em className="italic font-semibold text-[#15803D]">one client at a time</em>
            </h2>

            {/* Experience & Client Milestones */}
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4">
              <div className="rounded-2xl bg-[#FAF7F0] border border-[#E6E0D4] p-4 sm:p-5">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#2D246B] tabular-nums">
                  {BRAND_CONFIG.clientsServed}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#18181B]">
                  Clients Served
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#52525B]">
                  Salaried, business &amp; NRI families
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0FDF4] border border-[#15803D]/30 p-4 sm:p-5">
                <p className="text-2xl sm:text-3xl font-extrabold text-[#15803D] tabular-nums">
                  {BRAND_CONFIG.yearsExperience}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#18181B]">
                  Field Experience
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-[#52525B]">
                  Across bull, bear &amp; claim cycles
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-[#52525B] leading-relaxed">
              <p>
                Most Indian families don’t suffer from a lack of savings—they suffer from scattered
                advice. Old low-return endowment policies mixed with insurance, impulsive mutual fund
                picks, and health plans with hidden room-rent limits silently eat into years of hard
                work.
              </p>
              <p>
                At <strong className="font-semibold text-[#18181B]">{BRAND_CONFIG.brandName}</strong>,
                our philosophy is straightforward: keep protection pure, keep wealth compounding
                transparent, and explain every rupee in simple Hinglish or English before you sign
                anything.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {VALUES.map((val) => (
                <div
                  key={val.title}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-[#FAF7F0] border border-[#E6E0D4]"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#18181B]">
                      {val.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#52525B] leading-relaxed">{val.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
