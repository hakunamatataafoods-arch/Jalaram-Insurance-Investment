import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const FAQS = [
  {
    question: 'What is the minimum amount needed to start an SIP?',
    answer:
      'You can begin a Mutual Fund SIP with as little as ₹500 to ₹1,000 per month. What matters most is consistency and matching the fund category to your time horizon—we help you start comfortably and step it up as your salary or business income grows.',
  },
  {
    question: 'Can you review my existing LIC/endowment or health policies?',
    answer:
      'Yes, that is one of the most valuable parts of our free 15-minute audit. We check your existing policies for actual IRR returns, surrender or paid-up options, and hidden clauses like room-rent capping or disease sub-limits in your health insurance—with zero obligation to buy anything new.',
  },
  {
    question: 'How do you charge or earn as an advisor/distributor?',
    answer:
      'As an AMFI-registered Mutual Fund Distributor and IRDAI-licensed insurance intermediary, we do not charge you any upfront consultation or audit fee. We receive regulated trail commissions directly from the Asset Management Companies (AMCs) or insurers on investments/policies routed through us, with full transparency.',
  },
  {
    question: 'Is my money held by Jay Jalaram or directly with the Mutual Fund AMC / Insurer?',
    answer:
      'Your money never comes to our bank account. Every rupee goes directly from your bank account via secure UPI/NetBanking/NACH mandate straight to the SEBI-regulated Mutual Fund AMC or IRDAI-regulated Insurance Company, strictly in your own name and PAN.',
  },
  {
    question: `Do you serve clients outside ${BRAND_CONFIG.city}?`,
    answer: `Yes! While we are anchored in ${BRAND_CONFIG.city}, our onboarding, KYC, portfolio tracking, and annual review calls are 100% digital and paperless—serving salaried professionals, business owners, and families across India.`,
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-[#D97706]">Common Questions</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#18181B] tracking-tight">
            Straight answers before we{' '}
            <em className="italic font-medium text-[#2D246B]">even speak</em>
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="bg-white border border-[#E6E0D4] rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF7F0]/60 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#18181B]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#2D246B] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[#52525B] leading-relaxed border-t border-[#E6E0D4]/60">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
