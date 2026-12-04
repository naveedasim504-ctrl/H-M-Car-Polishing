import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Expand, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { buildWhatsAppUrl, cn, prefersReducedMotion } from '../lib/utils';

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All Studies');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const reduced = prefersReducedMotion();

  const filteredItems =
    selectedCategory === 'All Studies'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!lightboxItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(
            filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, filteredItems]);

  const stepLightbox = (direction: 1 | -1) => {
    if (!lightboxItem || filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    const nextIdx = (idx + direction + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <section
      id="work"
      className="relative border-t border-[#20262B] bg-[#080A0C] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header & Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#20262B] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
              Our Work · Visual Concepts
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F3] [text-wrap:balance] sm:text-4xl lg:text-5xl">
              Selected Finishes &amp; Detailing Examples.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C5CBD0]">
              Illustrative visual concepts showcasing automotive finishes and detailing techniques. Actual H&amp;M customer projects can be featured here as genuine photography becomes available.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery studies"
            className="flex flex-wrap items-center gap-1.5 rounded-sm border border-[#20262B] bg-[#121619] p-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'min-h-[38px] rounded-sm px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    active
                      ? 'bg-[#B69A6A] text-[#080A0C]'
                      : 'text-[#C5CBD0] hover:text-[#F5F5F3]'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredItems.map((item, idx) => {
            const isWide = item.span === 'wide' && selectedCategory === 'All Studies';
            return (
              <motion.figure
                key={item.id}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={cn(
                  'group flex flex-col justify-between overflow-hidden rounded-sm border border-[#20262B] bg-[#121619] transition-colors duration-200 hover:border-[#B69A6A]/50',
                  isWide ? 'md:col-span-2' : 'col-span-1'
                )}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Inspect ${item.title} in full-screen viewer`}
                  className={cn(
                    'relative block w-full overflow-hidden bg-[#080A0C] text-left cursor-pointer',
                    isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  )}
                >
                  {!failedImages[item.id] ? (
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      style={{ objectPosition: item.objectPosition || 'center center' }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#121619] text-sm text-[#C5CBD0]">
                      {item.title}
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0C]/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#080A0C]/80 text-[#F5F5F3] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5CBD0]">
                    <span className="text-[#B69A6A]">{item.serviceRef}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.isDemoConcept ? 'Illustrative Concept' : 'Client Vehicle'}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-medium text-[#F5F5F3]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#C5CBD0]">
                    {item.caption}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080A0C]/98 p-4 sm:p-8"
        >
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-[#20262B] pb-4">
            <div className="min-w-0">
              <p className="text-xs text-[#B69A6A]">
                {lightboxItem.serviceRef} ·{' '}
                {lightboxItem.isDemoConcept ? 'Illustrative Concept' : 'Client Vehicle'}
              </p>
              <h3 className="truncate font-display text-lg font-semibold text-[#F5F5F3] sm:text-xl">
                {lightboxItem.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close full-screen viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#20262B] bg-[#121619] text-[#F5F5F3] transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A] shrink-0 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center">
            <img
              src={lightboxItem.image}
              alt={lightboxItem.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-auto max-w-full rounded-sm border border-[#20262B] object-contain"
            />
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 border-t border-[#20262B] pt-4 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm text-[#C5CBD0]">{lightboxItem.caption}</p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous image"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#20262B] bg-[#121619] text-[#F5F5F3] transition-colors hover:border-[#B69A6A] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next image"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#20262B] bg-[#121619] text-[#F5F5F3] transition-colors hover:border-[#B69A6A] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  BUSINESS_INFO.contact.whatsappDigits,
                  `Hello H&M Car Polishing, I would like to enquire about ${lightboxItem.serviceRef}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#B69A6A] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#080A0C] uppercase transition-colors hover:bg-[#C7AC7C] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
