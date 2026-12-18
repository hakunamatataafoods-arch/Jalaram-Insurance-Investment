import { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';

interface NavbarProps {
  onBookReview: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'SIP Calculator', href: '#calculator' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'FAQs', href: '#faqs' },
];

export function Navbar({ onBookReview }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    'Namaste Manish ji, I would like to know more about Mutual Fund SIPs / Insurance review.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E6E0D4]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 lg:gap-4 xl:gap-8">
        {/* Zone 1: Box-free transparent brand logo + balanced heading */}
        <a
          href="#"
          className="flex items-center gap-3 text-[#2D246B] shrink-0 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D246B] rounded-md"
        >
          <img
            src={BRAND_CONFIG.logoUrl}
            alt={`${BRAND_CONFIG.brandName} logo`}
            className="h-12 sm:h-14 w-auto object-contain shrink-0"
          />
          <span className="font-extrabold text-[17px] leading-[1.15] sm:text-xl lg:text-lg xl:text-[22px] tracking-tight text-[#2D246B] max-w-[205px] sm:max-w-none sm:whitespace-nowrap">
            {BRAND_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Center navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-7 text-[13px] xl:text-sm font-medium text-[#52525B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#2D246B] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D246B] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Right CTAs */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E6E0D4] bg-white text-xs sm:text-sm font-medium text-[#18181B] hover:border-[#15803D] hover:text-[#15803D] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onBookReview}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#2D246B] text-[#FAF7F0] text-xs sm:text-sm font-semibold hover:bg-[#231B54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D246B]"
          >
            Book Free Review
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E6E0D4] bg-white text-[#18181B] active:scale-95 transition-transform cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E6E0D4] bg-[#FAF7F0] px-4 py-4 space-y-3 shadow-lg">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-3 rounded-xl bg-white border border-[#E6E0D4] text-sm font-semibold text-[#18181B] active:scale-[0.98] transition-transform"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-1 flex items-center gap-2.5 sm:hidden">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#15803D]/30 bg-[#F0FDF4] text-sm font-semibold text-[#15803D]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookReview();
              }}
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#2D246B] text-[#FAF7F0] text-sm font-semibold cursor-pointer"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Free Review</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
