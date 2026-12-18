import { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import { calculateMonthlyCompounding, formatLakhsCrores } from '../utils/formatINR';

interface HeroSectionProps {
  onBookReview: () => void;
}

const HORIZON_OPTIONS = [10, 15, 20] as const;

export function HeroSection({ onBookReview }: HeroSectionProps) {
  const [years, setYears] = useState<(typeof HORIZON_OPTIONS)[number]>(15);
  const monthly = 10000;

  const fdValue = calculateMonthlyCompounding(monthly, years, 6.5);
  const sipValue = calculateMonthlyCompounding(monthly, years, 12);
  const advantage = sipValue - fdValue;
  const invested = monthly * years * 12;

  const sipBarPct = 100;
  const fdBarPct = Math.round((fdValue / sipValue) * 100);

  const whatsappUrl = buildWhatsAppUrl(
    'Namaste Manish ji, I would like to book a Free 15-Min Portfolio & Policy Review.'
  );

  return (
    <section className="pt-5 pb-10 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center self-start gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E6E0D4] text-[11px] sm:text-sm font-medium text-[#2D246B] mb-4 sm:mb-5">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>
                AMFI Registered Distributor · {BRAND_CONFIG.city} / Pan-India
              </span>
            </div>

            <h1 className="font-serif text-[clamp(1.9rem,4.2vw,3.75rem)] leading-[1.1] tracking-tight font-bold text-[#18181B] max-w-2xl">
              Build <em className="italic font-semibold text-[#15803D]">lasting wealth</em> and
              protect your family—without the confusion.
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#52525B] max-w-xl">
              Personalized Mutual Fund SIPs, Term Life, Health, and Vehicle Insurance guidance
              backed by{' '}
              <strong className="font-semibold text-[#18181B]">
                {BRAND_CONFIG.yearsExperience} of experience
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-[#18181B]">
                {BRAND_CONFIG.clientsServed} happy customers
              </strong>
              .
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onBookReview}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2D246B] text-[#FAF7F0] text-sm sm:text-base font-semibold hover:bg-[#231B54] active:scale-[0.99] transition-all duration-150 shadow-sm cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D246B]"
              >
                <span>Book Free 15-Min Portfolio Review</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#E6E0D4] bg-white text-[#18181B] text-sm sm:text-base font-semibold hover:border-[#15803D] hover:text-[#15803D] active:scale-[0.99] transition-all duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Opening Page Proof Metrics: 20,000+ Customers & 25+ Years Experience */}
            <div className="mt-7 pt-5 border-t border-[#E6E0D4] space-y-3.5">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-white border border-[#E6E0D4] px-4 py-3">
                  <p className="text-xl sm:text-2xl font-extrabold text-[#2D246B] tabular-nums">
                    {BRAND_CONFIG.clientsServed}
                  </p>
                  <p className="text-xs sm:text-[13px] font-semibold text-[#18181B]">
                    Happy Customers
                  </p>
                </div>

                <div className="rounded-xl bg-[#F0FDF4] border border-[#15803D]/30 px-4 py-3">
                  <p className="text-xl sm:text-2xl font-extrabold text-[#15803D] tabular-nums">
                    {BRAND_CONFIG.yearsExperience}
                  </p>
                  <p className="text-xs sm:text-[13px] font-semibold text-[#18181B]">
                    Field Experience
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1 rounded-xl bg-white border border-[#E6E0D4] px-4 py-3 flex sm:block items-center justify-between">
                  <p className="text-base sm:text-xl font-extrabold text-[#18181B]">
                    100% Paperless
                  </p>
                  <p className="text-xs sm:text-[13px] font-medium text-[#52525B]">
                    Pan-India Digital Support
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52525B]">
                <span className="font-semibold text-[#18181B]">
                  AMFI ARN: {BRAND_CONFIG.amfiArn}
                </span>
                <span aria-hidden="true" className="text-[#D97706]">
                  •
                </span>
                <span>IRDAI Licensed: {BRAND_CONFIG.irdaiCode}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Editorial Comparison Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-white border border-[#E6E0D4] rounded-2xl p-6 sm:p-7 shadow-[0_12px_32px_-12px_rgba(45,36,107,0.08)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 flex-wrap pb-4 border-b border-[#E6E0D4]">
                  <div>
                    <p className="text-xs font-medium text-[#52525B]">Editorial Wealth Snapshot</p>
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#18181B] mt-0.5">
                      Same ₹10,000/month for {years} Years:
                    </h2>
                  </div>

                  {/* Horizon switcher */}
                  <div
                    role="group"
                    aria-label="Select comparison time horizon"
                    className="inline-flex items-center p-1 rounded-lg bg-[#FAF7F0] border border-[#E6E0D4]"
                  >
                    {HORIZON_OPTIONS.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setYears(yr)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                          years === yr
                            ? 'bg-[#2D246B] text-white'
                            : 'text-[#52525B] hover:text-[#18181B]'
                        }`}
                      >
                        {yr}Y
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs sm:text-sm text-[#52525B]">
                  <span>Total Capital Invested</span>
                  <span className="font-semibold text-[#18181B] tabular-nums">
                    {formatLakhsCrores(invested)}
                  </span>
                </div>

                {/* Comparison Stack */}
                <div className="mt-4 space-y-3.5">
                  {/* Card A: Bank FD */}
                  <div className="rounded-xl bg-[#FAF7F0] border border-[#E6E0D4] p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#18181B]">
                        Bank FD (~6.5% p.a.)
                      </span>
                      <span className="text-lg sm:text-xl font-bold text-[#18181B] tabular-nums">
                        ~{formatLakhsCrores(fdValue)}
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full rounded-full bg-[#E6E0D4] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#52525B]/60 transition-all duration-300"
                        style={{ width: `${fdBarPct}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-[#52525B]">
                      Taxed at slab rate · Barely beats retail inflation
                    </p>
                  </div>

                  {/* Card B: Mutual Fund SIP */}
                  <div className="rounded-xl bg-[#F0FDF4] border border-[#15803D]/35 p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                        <span className="text-sm font-semibold text-[#15803D]">
                          Mutual Fund SIP (12% illustrative)
                        </span>
                      </div>
                      <span className="text-xl sm:text-2xl font-bold text-[#15803D] tabular-nums">
                        ~{formatLakhsCrores(sipValue)}
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full rounded-full bg-[#15803D]/15 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                        style={{ width: `${sipBarPct}%` }}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs">
                      <span className="text-[#15803D] font-medium">
                        Compounding Wealth Difference
                      </span>
                      <span className="font-bold text-[#15803D] tabular-nums">
                        +{formatLakhsCrores(advantage)} extra
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E6E0D4] space-y-2">
                <a
                  href="#calculator"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D246B] hover:underline"
                >
                  <span>Customize your monthly SIP amount below</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <p className="text-[11px] leading-relaxed text-[#52525B]">
                  *Illustrative educational comparison assuming monthly compounding. Mutual fund
                  investments are subject to market risks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
