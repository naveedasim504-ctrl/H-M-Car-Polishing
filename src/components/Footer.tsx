import { BUSINESS_INFO } from '../data/business';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#20262B] bg-[#080A0C] py-12 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-[#20262B] pb-10 lg:flex-row lg:items-start">
          <div className="max-w-md">
            <a
              href="#home"
              className="font-display text-xl font-semibold tracking-tight text-[#F5F5F3]"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#C5CBD0]">
              {BUSINESS_INFO.address.formatted}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="font-mono tabular-nums text-[#F5F5F3] transition-colors hover:text-[#B69A6A]"
              >
                {BUSINESS_INFO.contact.phoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#20262B]">|</span>
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium tracking-wider text-[#B69A6A] uppercase transition-colors hover:text-[#F5F5F3]"
              >
                Google Maps Directions
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#C5CBD0] transition-colors hover:text-[#F5F5F3] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#C5CBD0]/80 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. {BUSINESS_INFO.city}, {BUSINESS_INFO.country}.
          </p>
          <p>
            Car Detailing · Car Polishing · Paint Correction · Vehicle Wrapping · Dent &amp; Scratch Removal
          </p>
        </div>
      </div>
    </footer>
  );
}
