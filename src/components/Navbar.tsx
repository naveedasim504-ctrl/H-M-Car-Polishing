import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { cn } from '../lib/utils';

interface NavbarProps {
  onGetQuoteClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onGetQuoteClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'work', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHash(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    setActiveHash(href);
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
        scrolled || mobileOpen
          ? 'border-b border-[#20262B] bg-[#080A0C]/95'
          : 'border-b border-transparent bg-gradient-to-b from-[#080A0C]/80 to-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:h-20 lg:px-12">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="font-display text-lg font-semibold tracking-tight text-[#F5F5F3] transition-colors hover:text-[#B69A6A] whitespace-nowrap shrink-0"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: 5 clean single-line text links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={cn(
                  'group relative py-1 text-sm font-medium tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0',
                  isActive ? 'text-[#F5F5F3]' : 'text-[#C5CBD0] hover:text-[#F5F5F3]'
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 -bottom-0.5 h-px bg-[#B69A6A] transition-transform duration-200 origin-left',
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  )}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGetQuoteClick();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#B69A6A] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#080A0C] uppercase transition-colors duration-150 hover:bg-[#C7AC7C] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#20262B] bg-[#121619]/90 text-[#F5F5F3] transition-colors hover:border-[#B69A6A] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#20262B] bg-[#080A0C] px-6 py-6 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="flex min-h-[44px] items-center justify-between border-b border-[#20262B]/60 py-3 text-base font-medium text-[#F5F5F3] transition-colors hover:text-[#B69A6A]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onGetQuoteClick();
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#B69A6A] px-5 py-3 text-xs font-semibold tracking-wider text-[#080A0C] uppercase cursor-pointer"
            >
              Enquire Now
            </button>
            <div className="pt-2 text-xs text-[#C5CBD0]">
              <p>{BUSINESS_INFO.address.shortFormatted}</p>
              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="mt-1 inline-block font-mono tabular-nums text-[#F5F5F3] hover:text-[#B69A6A]"
              >
                {BUSINESS_INFO.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
