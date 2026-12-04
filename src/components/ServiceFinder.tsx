import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SERVICES } from '../data/services';
import {
  SERVICE_FINDER_OPTIONS,
  buildServiceFinderWhatsAppEnquiry,
  type ServiceFinderOption,
} from '../data/serviceFinder';
import { cn, prefersReducedMotion } from '../lib/utils';

interface ServiceFinderProps {
  onUseEnquiryForm?: (serviceTitle: string) => void;
}

export function ServiceFinder({ onUseEnquiryForm }: ServiceFinderProps) {
  const reduced = prefersReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [vehicleDetails, setVehicleDetails] = useState('');
  const [failedCardImages, setFailedCardImages] = useState<Record<string, boolean>>({});
  const [failedResultImage, setFailedResultImage] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const selectedOption: ServiceFinderOption | null =
    SERVICE_FINDER_OPTIONS.find((item) => item.id === selectedId) ?? null;

  const matchedService = selectedOption
    ? SERVICES.find((s) => s.id === selectedOption.suggestedServiceId) ?? SERVICES[0]
    : null;

  const whatsappEnquiry = selectedOption
    ? buildServiceFinderWhatsAppEnquiry(
        selectedOption.suggestedServiceName,
        vehicleDetails
      )
    : null;

  const handleSelectOption = (optionId: string) => {
    setSelectedId(optionId);
    setFailedResultImage(false);

    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'nearest',
        });
      });
    }
  };

  return (
    <section
      id="service-finder"
      aria-label="Interactive Service Finder — Find the Right Care for Your Car"
      className="relative border-t border-[#20262B] bg-[#080A0C] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#20262B] pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
              Interactive Service Finder
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F3] [text-wrap:balance] sm:text-4xl lg:text-5xl">
              What Does Your Car Need?
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[#C5CBD0] sm:text-base">
            Tell us what you&apos;d like to improve about your vehicle. Explore the services that may suit your needs and contact our team for an assessment.
          </p>
        </motion.div>

        {/* Six Selectable Visual Cards (3 columns desktop, 2 columns tablet, 1 column compact mobile) */}
        <div
          role="radiogroup"
          aria-label="Select what your car needs"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {SERVICE_FINDER_OPTIONS.map((option, idx) => {
            const isSelected = option.id === selectedId;
            return (
              <motion.button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectOption(option.id)}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  'group flex min-h-[44px] flex-col justify-between overflow-hidden rounded-sm border text-left transition-[transform,border-color,background-color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B69A6A] cursor-pointer',
                  isSelected
                    ? 'border-[#B69A6A] bg-[#161B20] shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                    : 'border-[#20262B] bg-[#121619] hover:-translate-y-0.5 hover:border-[#B69A6A]/55'
                )}
              >
                <div className="w-full">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#080A0C]">
                    {!failedCardImages[option.id] ? (
                      <img
                        src={option.conditionImage}
                        alt={option.conditionImageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCardImages((prev) => ({
                            ...prev,
                            [option.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,#1A2026_0%,#080A0C_75%)] px-4 text-center">
                        <span className="font-display text-sm font-medium text-[#C5CBD0]">
                          {option.title}
                        </span>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121619] via-[#121619]/15 to-transparent"
                    />
                  </div>

                  <div className="px-5 pt-4 pb-5 sm:px-6 sm:pt-5 sm:pb-6">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono tabular-nums text-[#B69A6A]">
                        {option.index}
                      </span>

                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 font-medium transition-colors',
                          isSelected ? 'text-[#B69A6A]' : 'text-[#C5CBD0]/70 group-hover:text-[#F5F5F3]'
                        )}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Selected</span>
                          </>
                        ) : (
                          <span>Select</span>
                        )}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#F5F5F3] sm:text-xl">
                      {option.title}
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#C5CBD0]">
                      {option.description}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Recommendation Output */}
        <div
          ref={resultRef}
          aria-live="polite"
          className="mt-8 scroll-mt-24 lg:mt-10"
        >
          {selectedOption && matchedService && whatsappEnquiry ? (
            <motion.div
              key={selectedOption.id}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-[#B69A6A]/45 bg-[#121619] lg:grid-cols-12"
            >
              {/* Result Visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#080A0C] lg:col-span-5 lg:aspect-auto lg:h-full">
                {!failedResultImage ? (
                  <img
                    src={matchedService.image}
                    alt={matchedService.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setFailedResultImage(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[240px] w-full items-center justify-center bg-[#080A0C] px-6 text-center">
                    <span className="font-display text-lg font-medium text-[#C5CBD0]">
                      {selectedOption.suggestedServiceName}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0C]/85 via-transparent to-transparent"
                />

                <p className="absolute bottom-4 left-5 right-5 text-[11px] text-[#C5CBD0]/90">
                  Illustrative automotive example · {matchedService.subtitle}
                </p>
              </div>

              {/* Suggested Service Guidance & WhatsApp Action */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                    <span className="font-medium tracking-wide text-[#B69A6A]">
                      Your Suggested Service
                    </span>
                    <span aria-hidden="true" className="text-[#C5CBD0]/40">
                      ·
                    </span>
                    <span className="text-[#C5CBD0]">
                      Selected: {selectedOption.title}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-[#F5F5F3] sm:text-3xl">
                    {selectedOption.suggestedServiceName}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C5CBD0] sm:text-base">
                    {selectedOption.explanation}
                  </p>

                  {/* Optional Vehicle Details Field for WhatsApp Prefill */}
                  <div className="mt-6 max-w-md">
                    <label
                      htmlFor="finder-vehicle-details"
                      className="block text-xs font-medium text-[#C5CBD0]"
                    >
                      Your Vehicle (Optional — included in your WhatsApp message)
                    </label>
                    <input
                      id="finder-vehicle-details"
                      type="text"
                      value={vehicleDetails}
                      onChange={(e) => setVehicleDetails(e.target.value)}
                      placeholder="e.g. 2022 Range Rover Sport or Black Sedan"
                      className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#20262B] bg-[#080A0C] px-4 py-2.5 text-sm text-[#F5F5F3] placeholder:text-[#C5CBD0]/40 focus:border-[#B69A6A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-8 space-y-5 border-t border-[#20262B] pt-6">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={whatsappEnquiry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-sm bg-[#B69A6A] px-6 py-3 text-xs font-semibold tracking-wider text-[#080A0C] uppercase transition-colors hover:bg-[#C7AC7C] whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Enquire About {selectedOption.suggestedServiceName}
                      </span>
                    </a>

                    {onUseEnquiryForm && (
                      <button
                        type="button"
                        onClick={() =>
                          onUseEnquiryForm(selectedOption.suggestedServiceName)
                        }
                        className="inline-flex min-h-[44px] items-center gap-2 px-2 py-2 text-xs font-medium text-[#C5CBD0] transition-colors hover:text-[#B69A6A] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Or use website enquiry form</span>
                        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-1 text-xs leading-relaxed text-[#C5CBD0]/80">
                    <p>
                      This is general guidance, not a professional diagnosis. H&amp;M Car Polishing can assess your vehicle and advise on suitable treatment.
                    </p>
                    <p>
                      Clicking the button opens WhatsApp to{' '}
                      <span className="font-mono tabular-nums text-[#F5F5F3]">
                        {BUSINESS_INFO.contact.phoneDisplay}
                      </span>{' '}
                      with a prefilled message for you to review and send manually.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#20262B] bg-[#121619]/70 px-6 py-5 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
                  Find the Right Care for Your Car
                </p>
                <p className="text-sm text-[#C5CBD0]">
                  Select one of the six options above to view the relevant service and prepare a direct WhatsApp message to our team.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#C5CBD0]/80 whitespace-nowrap shrink-0">
                <span>Choose an option above</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#B69A6A]" aria-hidden="true" />
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
