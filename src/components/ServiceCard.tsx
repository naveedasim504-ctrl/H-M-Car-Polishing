import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import type { ServiceItem } from '../data/services';
import { buildWhatsAppUrl, cn, prefersReducedMotion } from '../lib/utils';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceTitle: string) => void;
}

export function ServiceCard({ service, onSelectService }: ServiceCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);
  const reduced = prefersReducedMotion();

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduced || !cardRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    cardRef.current.style.transform = `perspective(1200px) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(px * 3).toFixed(2)}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  };

  const whatsappHref = buildWhatsAppUrl(
    BUSINESS_INFO.contact.whatsappDigits,
    service.whatsappPrompt
  );

  if (service.featured) {
    return (
      <motion.article
        id={`service-${service.id}`}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="group col-span-1 scroll-mt-24 overflow-hidden rounded-sm border border-[#20262B] bg-[#121619] transition-[transform,border-color] duration-200 ease-out hover:border-[#B69A6A]/50 lg:col-span-2"
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#080A0C] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
            {!imgError ? (
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[280px] w-full items-center justify-center bg-[#121619] text-sm text-[#C5CBD0]">
                {service.title}
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121619]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#121619]/60"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex items-center gap-3 text-xs text-[#C5CBD0]">
                <span className="font-mono tabular-nums text-[#B69A6A]">{service.index}</span>
                <span aria-hidden="true">·</span>
                <span>{service.subtitle}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F5F3] sm:text-3xl">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#C5CBD0] sm:text-base">
                {service.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#20262B] pt-6">
                {service.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-sm text-[#F5F5F3]/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-4 bg-[#B69A6A] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#B69A6A] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#080A0C] uppercase transition-colors duration-150 hover:bg-[#C7AC7C] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Enquire About {service.title}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#20262B] bg-[#080A0C]/60 px-4 py-2.5 text-xs font-medium tracking-wider text-[#F5F5F3] uppercase transition-colors duration-150 hover:border-[#B69A6A] hover:text-[#B69A6A] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      id={`service-${service.id}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group flex scroll-mt-24 flex-col justify-between overflow-hidden rounded-sm border border-[#20262B] bg-[#121619] transition-[transform,border-color] duration-200 ease-out hover:border-[#B69A6A]/50'
      )}
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#080A0C]">
          {!imgError ? (
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#121619] text-sm text-[#C5CBD0]">
              {service.title}
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121619] via-transparent to-transparent opacity-80"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 text-xs text-[#C5CBD0]">
            <span className="font-mono tabular-nums text-[#B69A6A]">{service.index}</span>
            <span aria-hidden="true">·</span>
            <span>{service.subtitle}</span>
          </div>

          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F5F5F3] sm:text-2xl">
            {service.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#C5CBD0]">
            {service.description}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-[#20262B] px-6 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => onSelectService(service.title)}
          className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-wider text-[#F5F5F3] uppercase transition-colors duration-150 hover:text-[#B69A6A] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Enquire About {service.title}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#B69A6A]" aria-hidden="true" />
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp enquiry for ${service.title}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#20262B] text-[#C5CBD0] transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A] shrink-0"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}
