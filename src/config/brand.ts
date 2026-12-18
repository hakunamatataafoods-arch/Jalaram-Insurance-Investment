/**
 * Centralized brand configuration for Jay Jalaram Insurance & Investment.
 * Replace the bracketed placeholder tokens below before production launch.
 */
export const BRAND_CONFIG = {
  brandName: 'Jay Jalaram Insurance & Investment',
  shortBrandName: 'Jay Jalaram',
  logoUrl: '/assets/aistudio/jalaram_logo_transparent.png',
  founderName: 'Manish K Patel',
  founderTitle: 'Founder & Financial Distributor',
  founderPhoto: '/src/assets/images/founder_manish_patel_1797572836692.jpg',
  city: 'Karamsad, Anand, Gujarat',
  address:
    'F/5, nr. Bhagwati bhajiya house At & po:Karamsad-388325, Nand Tanuj Society, Karamsad, Anand, Gujarat 388325',
  whatsappNumber: '[YOUR_WHATSAPP_NUMBER]',
  whatsappHref: 'https://wa.me/91[YOUR_WHATSAPP_NUMBER]',
  phoneDisplay: '[+91-XXXXXXXXXX]',
  email: '[YOUR_EMAIL]',
  amfiArn: '[ARN-XXXXXX]',
  irdaiCode: '[IRDAI_CODE]',
  clientsServed: '20,000+',
  yearsExperience: '25+ Years',
  instagramHandle: '@jalaram_.investment',
  instagramUrl: 'https://www.instagram.com/jalaram_.investment/',
  officeHours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const digits = BRAND_CONFIG.whatsappNumber.replace(/\D/g, '');
  const base = digits
    ? `https://wa.me/${digits.startsWith('91') ? digits : `91${digits}`}`
    : BRAND_CONFIG.whatsappHref;
  return `${base}?text=${encodeURIComponent(message)}`;
}
