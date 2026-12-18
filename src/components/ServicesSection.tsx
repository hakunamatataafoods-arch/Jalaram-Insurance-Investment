import { useState } from 'react';
import {
  ArrowRight,
  Car,
  Check,
  GraduationCap,
  HeartPulse,
  Shield,
  TrendingUp,
} from 'lucide-react';

export type AuditServiceGoal =
  | 'Start Mutual Fund SIP'
  | 'Term Life Insurance'
  | 'Health Insurance'
  | 'Vehicle Insurance'
  | 'Review Existing Policies'
  | 'Retirement Planning';

interface ServicesSectionProps {
  onSelectService: (goal: AuditServiceGoal) => void;
}

type ServiceCategory = 'all' | 'wealth' | 'protection';

const SERVICES = [
  {
    number: '01',
    category: 'wealth' as const,
    title: 'Mutual Fund SIPs & Wealth Creation',
    idealFor: 'Salaried professionals & growing families',
    icon: TrendingUp,
    accentColor: 'text-[#15803D]',
    accentBg: 'bg-[#F0FDF4]',
    image: '/src/assets/images/service_mutual_funds_1797574162225.jpg',
    imageAlt: 'Indian couple reviewing their family Mutual Fund SIP plan together at home',
    goal: 'Start Mutual Fund SIP' as AuditServiceGoal,
    benefits: [
      'Goal-based SIP allocation aligned to 3–20+ year horizons',
      'Annual step-up strategies as your income grows',
      'Existing portfolio overlap & high-expense fund cleanup',
    ],
  },
  {
    number: '02',
    category: 'protection' as const,
    title: 'Term Life Insurance',
    idealFor: 'Primary earners & young parents',
    icon: Shield,
    accentColor: 'text-[#2D246B]',
    accentBg: 'bg-[#FAF7F0]',
    image: '/src/assets/images/service_term_life_1797574162874.jpg',
    imageAlt: 'Indian father smiling with his young child in a sunlit courtyard',
    goal: 'Term Life Insurance' as AuditServiceGoal,
    benefits: [
      'Pure protection planning—keeping insurance separate from returns',
      'Dedicated claim-settlement guidance for your family',
      'Human Life Value calculation for the right sum assured',
    ],
  },
  {
    number: '03',
    category: 'protection' as const,
    title: 'Family Health Insurance',
    idealFor: 'Nuclear families & senior parents',
    icon: HeartPulse,
    accentColor: 'text-[#D97706]',
    accentBg: 'bg-[#FFFBEB]',
    image: '/src/assets/images/service_health_family_1797574162640.jpg',
    imageAlt: 'Multi-generational Indian family smiling together in their living room',
    goal: 'Health Insurance' as AuditServiceGoal,
    benefits: [
      'Hospitalization cover without hidden room-rent or co-pay traps',
      'Super top-up structures for ₹25L–₹1Cr protection',
      'Specialized coverage planning for aging parents',
    ],
  },
  {
    number: '04',
    category: 'wealth' as const,
    title: 'Retirement & Child Education Planning',
    idealFor: 'Long-term family milestones',
    icon: GraduationCap,
    accentColor: 'text-[#2D246B]',
    accentBg: 'bg-[#FAF7F0]',
    image: '/src/assets/images/service_retirement_edu_1797574160402.jpg',
    imageAlt: 'Indian mother helping her daughter plan college education at a study desk',
    goal: 'Retirement Planning' as AuditServiceGoal,
    benefits: [
      'Education & retirement corpus adjusted for realistic Indian inflation',
      'Smooth transition from growth equity to steady SWP income',
      'Zero last-minute loan stress for college or wedding milestones',
    ],
  },
  {
    number: '05',
    category: 'protection' as const,
    title: 'Motor & Vehicle Insurance',
    idealFor: 'Car, two-wheeler & commercial vehicle owners',
    icon: Car,
    accentColor: 'text-[#2D246B]',
    accentBg: 'bg-[#FAF7F0]',
    image: '/src/assets/images/service_vehicle_motor_1797574162884.jpg',
    imageAlt: 'Modern family SUV and scooter parked cleanly at an Indian home driveway',
    goal: 'Vehicle Insurance' as AuditServiceGoal,
    benefits: [
      'Comprehensive & zero-depreciation cover for cars and two-wheelers',
      'Instant paperless renewals with NCB (No Claim Bonus) protection',
      'Engine cover, roadside assistance & cashless garage claim support',
    ],
  },
];

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'wealth', label: 'Wealth & SIPs' },
  { id: 'protection', label: 'Life, Health & Vehicle' },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((item) => item.category === filter);

  return (
    <section id="services" className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D97706]">Core Advisory Pillars</p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-[#18181B] tracking-tight">
              Clear guidance for every stage of{' '}
              <em className="italic font-semibold text-[#2D246B]">family wealth &amp; protection</em>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
              From Mutual Fund SIPs to Term Life, Health, and Motor Vehicle insurance—we simplify
              every policy in plain language.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter advisory services"
            className="inline-flex self-start items-center gap-1 p-1 rounded-xl bg-white border border-[#E6E0D4]"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#2D246B] text-white'
                    : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {visibleServices.map((service) => {
            const Icon = service.icon;
            const isWideFeature = filter === 'all' && service.number === '05';
            const imgFailed = failedImages[service.number];

            return (
              <article
                key={service.number}
                className={`bg-white border border-[#E6E0D4] rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(24,24,27,0.03)] transition-transform duration-150 hover:-translate-y-0.5 ${
                  isWideFeature
                    ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-12 items-stretch'
                    : 'flex flex-col'
                }`}
              >
                {/* Editorial Service Image */}
                <div
                  className={`relative bg-[#FAF7F0] overflow-hidden ${
                    isWideFeature
                      ? 'md:col-span-5 aspect-[16/10] md:aspect-auto md:min-h-[280px]'
                      : 'aspect-[4/3] w-full'
                  }`}
                >
                  {!imgFailed ? (
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [service.number]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF7F0] to-[#E6E0D4]">
                      <Icon className={`w-10 h-10 ${service.accentColor} mb-2`} aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#18181B]">{service.title}</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div
                  className={`p-5 sm:p-7 flex flex-col justify-between flex-1 ${
                    isWideFeature ? 'md:col-span-7' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-lg border border-[#E6E0D4] ${service.accentBg} flex items-center justify-center shrink-0`}
                        >
                          <Icon className={`w-4 h-4 ${service.accentColor}`} aria-hidden="true" />
                        </div>
                        <p className="text-xs font-medium text-[#52525B]">
                          Ideal for · <span className="text-[#18181B]">{service.idealFor}</span>
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#52525B] tabular-nums shrink-0">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-xl sm:text-2xl font-bold text-[#18181B]">
                      {service.title}
                    </h3>

                    <ul className="mt-4 space-y-2.5">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#52525B]">
                          <Check
                            className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E6E0D4]">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.goal)}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-between sm:justify-start gap-2 text-sm font-semibold text-[#2D246B] hover:text-[#15803D] transition-colors cursor-pointer"
                    >
                      <span>
                        {service.number === '05'
                          ? 'Get vehicle insurance quote or renewal'
                          : 'Discuss this in your free review'}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
