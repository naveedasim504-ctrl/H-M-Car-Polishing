import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl } from '../lib/utils';

export function WhatsAppButton() {
  const href = buildWhatsAppUrl(
    BUSINESS_INFO.contact.whatsappDigits,
    BUSINESS_INFO.contact.defaultWhatsAppMessage
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact H&M Car Polishing on WhatsApp"
      className="group fixed right-5 bottom-5 z-30 inline-flex h-12 items-center gap-2.5 rounded-sm border border-[#B69A6A]/60 bg-[#121619]/95 px-4 text-xs font-semibold tracking-wider text-[#F5F5F3] shadow-lg transition-colors duration-150 hover:border-[#B69A6A] hover:bg-[#B69A6A] hover:text-[#080A0C] sm:right-8 sm:bottom-8"
    >
      <MessageCircle className="h-4 w-4 text-[#B69A6A] group-hover:text-current" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
