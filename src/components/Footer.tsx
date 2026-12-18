import { Instagram, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function Footer() {
  return (
    <footer className="bg-[#2D246B] text-[#FAF7F0] pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FAF7F0]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {BRAND_CONFIG.brandName}
            </h2>
            <p className="mt-3 text-sm text-[#FAF7F0]/80 leading-relaxed max-w-md">
              With {BRAND_CONFIG.yearsExperience} of experience serving {BRAND_CONFIG.clientsServed}{' '}
              customers, we help Indian families build long-term wealth via Mutual Fund SIPs and
              protect what matters with honest Term, Health &amp; Vehicle Insurance guidance.
            </p>
            <p className="mt-4 text-xs font-medium text-[#FAF7F0]/90 tabular-nums">
              AMFI ARN: {BRAND_CONFIG.amfiArn} | IRDAI: {BRAND_CONFIG.irdaiCode}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FAF7F0]/80">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-white transition-colors">
                  FD vs SIP Calculator
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Connect</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#FAF7F0]/80">
              <li>{BRAND_CONFIG.founderName} · {BRAND_CONFIG.city}</li>
              <li className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND_CONFIG.address}</span>
              </li>
              <li className="tabular-nums">{BRAND_CONFIG.phoneDisplay}</li>
              <li className="break-all">{BRAND_CONFIG.email}</li>
              <li>
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FAF7F0] hover:text-white font-medium"
                >
                  <Instagram className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
                  <span>Instagram: {BRAND_CONFIG.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Legal & Risk Disclaimer */}
        <div className="pt-8 space-y-4">
          <div className="rounded-xl bg-[#FAF7F0]/5 border border-[#FAF7F0]/15 p-4 sm:p-5">
            <p className="text-xs font-semibold text-[#FAF7F0] mb-1.5">
              Regulatory &amp; Risk Disclosure
            </p>
            <p className="text-xs leading-relaxed text-[#FAF7F0]/80">
              Mutual Fund investments are subject to market risks, read all scheme related documents
              carefully. Past performance is not indicative of future returns. Calculators and
              illustrations are for educational purposes only. Insurance is the subject matter of
              solicitation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#FAF7F0]/70">
            <p>
              © {new Date().getFullYear()} {BRAND_CONFIG.brandName}. All rights reserved.
            </p>
            <p>100% Paperless Pan-India Support</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
