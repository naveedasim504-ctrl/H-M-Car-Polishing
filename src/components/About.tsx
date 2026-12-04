import { motion } from 'motion/react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { prefersReducedMotion } from '../lib/utils';

export function About() {
  const reduced = prefersReducedMotion();

  return (
    <section
      id="about"
      className="relative border-t border-[#20262B] bg-[#080A0C] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Statement */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
              About H&amp;M Car Polishing · Al Quoz, Dubai
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F3] [text-wrap:balance] sm:text-4xl lg:text-5xl">
              Direct, Practical Automotive Care in Dubai.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#C5CBD0]">
              Based at Unit 4, Street 19 in Al Quoz Industrial Area 3, H&amp;M Car Polishing helps vehicle owners across Dubai keep their cars clean, bright, and well cared for.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#C5CBD0]">
              From routine interior and exterior upkeep to paintwork correction, colour wraps, and minor bodywork repairs, you can call or message H&amp;M Car Polishing on WhatsApp to discuss your vehicle and arrange a visit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#20262B] bg-[#121619] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F5F3] uppercase transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A] whitespace-nowrap shrink-0"
              >
                <MapPin className="h-4 w-4 text-[#B69A6A]" aria-hidden="true" />
                <span>View Directions</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.contact.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2.5 font-mono text-xs tabular-nums text-[#C5CBD0] transition-colors hover:text-[#F5F5F3] whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5 text-[#B69A6A]" aria-hidden="true" />
                <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Structural Pillars */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between border-t border-[#20262B] pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"
          >
            <div className="divide-y divide-[#20262B]">
              <div className="pb-6">
                <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
                  01 — Services
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C5CBD0]">
                  Focused on interior and exterior vehicle care, from gloss restoration and swirl reduction to colour wraps and minor dent or scratch repairs.
                </p>
              </div>

              <div className="py-6">
                <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
                  02 — Location
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C5CBD0]">
                  Find us at {BUSINESS_INFO.address.formatted}—convenient for drop-off and in-person vehicle checks.
                </p>
              </div>

              <div className="pt-6">
                <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
                  03 — Direct Consultation
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#C5CBD0]">
                  Call or message{' '}
                  <a
                    href={BUSINESS_INFO.contact.phoneHref}
                    className="font-mono tabular-nums text-[#F5F5F3] underline decoration-[#B69A6A]/50 underline-offset-4 hover:text-[#B69A6A]"
                  >
                    {BUSINESS_INFO.contact.phoneDisplay}
                  </a>{' '}
                  on WhatsApp to talk through your car’s condition, confirm opening times, and arrange a visit.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
