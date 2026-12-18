import { CalendarCheck2, FileCheck2, Laptop, Scale } from 'lucide-react';

const TRUST_ITEMS = [
  {
    icon: FileCheck2,
    title: 'Regulatory Transparency',
    detail: 'AMFI & IRDAI compliant',
  },
  {
    icon: Scale,
    title: 'Need-Based Advice',
    detail: 'Zero forced policy sales',
  },
  {
    icon: Laptop,
    title: 'Digital & Paperless',
    detail: 'Pan-India WhatsApp & video',
  },
  {
    icon: CalendarCheck2,
    title: 'Annual Checkups',
    detail: 'Tracking & rebalancing',
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Core Trust Pillars" className="border-y border-[#E6E0D4] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 p-3 sm:p-0 rounded-xl sm:rounded-none bg-[#FAF7F0] sm:bg-transparent border border-[#E6E0D4] sm:border-0"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white sm:bg-[#FAF7F0] border border-[#E6E0D4] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#2D246B]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xs sm:text-sm font-semibold text-[#18181B] leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-[11px] sm:text-sm text-[#52525B] leading-snug">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
