import { motion } from 'motion/react';
import { SERVICES } from '../data/services';
import { prefersReducedMotion } from '../lib/utils';
import { ServiceCard } from './ServiceCard';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const reduced = prefersReducedMotion();

  return (
    <section
      id="services"
      className="relative border-t border-[#20262B] bg-[#080A0C] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#20262B] pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
              Our Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F3] [text-wrap:balance] sm:text-4xl lg:text-5xl">
              Focused Automotive Care in Al Quoz.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#C5CBD0] sm:text-base">
            Five core services under one roof—helping Dubai drivers protect, restore, and refresh their vehicles with straightforward advice and careful work.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
