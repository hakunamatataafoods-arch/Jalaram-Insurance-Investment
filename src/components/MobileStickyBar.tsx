import { Calculator, CalendarCheck, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/brand';

interface MobileStickyBarProps {
  onBookReview: () => void;
}

export function MobileStickyBar({ onBookReview }: MobileStickyBarProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Namaste Manish ji, I would like to book a Free 15-Minute Portfolio & Policy Audit.'
  );

  return (
    <div
      role="region"
      aria-label="Quick mobile actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-t border-[#E6E0D4] px-3 py-2 shadow-[0_-4px_20px_rgba(24,24,27,0.06)]"
    >
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <a
          href="#calculator"
          aria-label="Jump to SIP Calculator"
          className="h-11 px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-[#E6E0D4] text-[#2D246B] text-xs font-semibold whitespace-nowrap active:scale-95 transition-transform"
        >
          <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>SIP</span>
        </a>

        <button
          type="button"
          onClick={onBookReview}
          className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#2D246B] text-[#FAF7F0] text-sm font-semibold whitespace-nowrap cursor-pointer active:scale-[0.98] transition-transform"
        >
          <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Free Review</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#15803D] text-white text-sm font-semibold whitespace-nowrap active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
