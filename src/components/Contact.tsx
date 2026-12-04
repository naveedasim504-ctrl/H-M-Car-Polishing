import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SERVICES } from '../data/services';
import { buildWhatsAppUrl } from '../lib/utils';

interface ContactProps {
  preselectedService: string;
}

export function Contact({ preselectedService }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setPreparedUrl(null);
    }
  }, [preselectedService]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    BUSINESS_INFO.contact.whatsappDigits,
    BUSINESS_INFO.contact.defaultWhatsAppMessage
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name so we can address your enquiry.');
      return;
    }

    const digitsCount = trimmedPhone.replace(/[^0-9]/g, '').length;
    const validChars = /^[0-9+\s()-]+$/.test(trimmedPhone);
    if (!validChars || digitsCount < 7 || digitsCount > 15) {
      setError('Please enter a valid contact phone number (7–15 digits).');
      return;
    }

    const compiledLines = [
      `Hello H&M Car Polishing, I would like to enquire about ${service}.`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      trimmedMsg ? `Vehicle Make, Model & Notes: ${trimmedMsg}` : null,
    ].filter(Boolean);

    const compiledMessage = compiledLines.join('\n');
    const url = buildWhatsAppUrl(
      BUSINESS_INFO.contact.whatsappDigits,
      compiledMessage
    );

    setPreparedText(compiledMessage);
    setPreparedUrl(url);
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#20262B] bg-[#080A0C] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-2xl pb-12">
          <p className="text-xs font-medium tracking-wide text-[#B69A6A]">
            Contact &amp; Location
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F3] [text-wrap:balance] sm:text-4xl lg:text-5xl">
            Get in Touch for a Vehicle Assessment.
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Address, Phone, WhatsApp, Directions */}
          <div className="flex flex-col justify-between rounded-sm border border-[#20262B] bg-[#121619] p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F5F5F3]">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="mt-1 text-xs tracking-wide text-[#B69A6A]">
                  Dubai, United Arab Emirates
                </p>
              </div>

              <div className="space-y-5 border-t border-[#20262B] pt-6 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 text-[#B69A6A] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F5F5F3]">Location</p>
                    <p className="mt-1 leading-relaxed text-[#C5CBD0]">
                      {BUSINESS_INFO.address.unit}, {BUSINESS_INFO.address.street},
                      <br />
                      {BUSINESS_INFO.address.area},
                      <br />
                      {BUSINESS_INFO.address.city}, {BUSINESS_INFO.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-4 w-4 text-[#B69A6A] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[#F5F5F3]">Telephone &amp; WhatsApp</p>
                    <a
                      href={BUSINESS_INFO.contact.phoneHref}
                      className="mt-1 inline-block font-mono text-base tabular-nums text-[#F5F5F3] transition-colors hover:text-[#B69A6A]"
                    >
                      {BUSINESS_INFO.contact.phoneDisplay}
                    </a>
                    <p className="mt-2 text-xs leading-relaxed text-[#C5CBD0]">
                      {BUSINESS_INFO.hoursNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#20262B] pt-6">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#B69A6A] px-5 py-3 text-xs font-semibold tracking-wider text-[#080A0C] uppercase transition-colors hover:bg-[#C7AC7C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#20262B] bg-[#080A0C] px-4 py-2.5 text-xs font-medium tracking-wider text-[#F5F5F3] uppercase transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B69A6A]" aria-hidden="true" />
                  <span>Call Us</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#20262B] bg-[#080A0C] px-4 py-2.5 text-xs font-medium tracking-wider text-[#F5F5F3] uppercase transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A]"
                >
                  <Navigation className="h-3.5 w-3.5 text-[#B69A6A]" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Honest WhatsApp Enquiry Builder Form */}
          <div
            id="contact-enquiry"
            className="flex scroll-mt-24 flex-col justify-between rounded-sm border border-[#20262B] bg-[#121619] p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F5F5F3] sm:text-2xl">
                Prepare a Service Enquiry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C5CBD0]">
                Tell us your vehicle make and model, the service you are interested in, and any notes below. Once WhatsApp opens, you can also attach a few photos of your car to help us advise you.
              </p>
            </div>

            {!preparedUrl ? (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-medium text-[#C5CBD0]"
                    >
                      Your Name
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Full name"
                      className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#20262B] bg-[#080A0C] px-4 py-2.5 text-sm text-[#F5F5F3] placeholder:text-[#C5CBD0]/40 focus:border-[#B69A6A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-medium text-[#C5CBD0]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="+971 5X XXX XXXX"
                      className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#20262B] bg-[#080A0C] px-4 py-2.5 font-mono text-sm tabular-nums text-[#F5F5F3] placeholder:font-sans placeholder:text-[#C5CBD0]/40 focus:border-[#B69A6A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-xs font-medium text-[#C5CBD0]"
                  >
                    Requested Service
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 block min-h-[44px] w-full rounded-sm border border-[#20262B] bg-[#080A0C] px-4 py-2.5 text-sm text-[#F5F5F3] focus:border-[#B69A6A] focus:outline-none"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Multiple Services / Consultation">
                      Multiple Services / Consultation
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-medium text-[#C5CBD0]"
                  >
                    Vehicle Make, Model &amp; Notes (Optional)
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. 2022 Porsche Cayenne — looking for paint correction on the bonnet and front doors. I can send photos on WhatsApp."
                    className="mt-2 block w-full rounded-sm border border-[#20262B] bg-[#080A0C] px-4 py-3 text-sm text-[#F5F5F3] placeholder:text-[#C5CBD0]/40 focus:border-[#B69A6A] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-amber-400">
                    {error}
                  </p>
                )}

                <div className="space-y-3 pt-2">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-sm bg-[#B69A6A] px-7 py-3 text-xs font-semibold tracking-wider text-[#080A0C] uppercase transition-colors hover:bg-[#C7AC7C] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Continue to WhatsApp</span>
                    </button>

                    <p className="text-xs text-[#C5CBD0]">
                      Prepares a WhatsApp message to{' '}
                      <span className="font-mono tabular-nums text-[#F5F5F3]">
                        {BUSINESS_INFO.contact.phoneDisplay}
                      </span>{' '}
                      where you can attach photos
                    </p>
                  </div>

                  <p className="text-[11px] leading-relaxed text-[#C5CBD0]/80">
                    The information entered above is used only to prepare your prefilled WhatsApp enquiry on this device—nothing is sent until you send the message in WhatsApp.
                  </p>
                </div>
              </form>
            ) : (
              <div className="mt-8 space-y-6 rounded-sm border border-[#B69A6A]/40 bg-[#080A0C] p-6">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#B69A6A] uppercase">
                    Message Preview
                  </p>
                  <h4 className="mt-1 font-display text-lg font-medium text-[#F5F5F3]">
                    Review &amp; Open in WhatsApp
                  </h4>
                  <p className="mt-2 text-sm text-[#C5CBD0]">
                    Your enquiry for <span className="text-[#F5F5F3]">{service}</span> is ready below, but has not been sent yet. Open WhatsApp to send it to{' '}
                    <span className="font-mono tabular-nums text-[#F5F5F3]">
                      {BUSINESS_INFO.contact.phoneDisplay}
                    </span>{' '}
                    and attach photos of your vehicle manually if helpful.
                  </p>
                </div>

                <pre className="whitespace-pre-wrap rounded-sm border border-[#20262B] bg-[#121619] p-4 font-sans text-xs leading-relaxed text-[#C5CBD0]">
                  {preparedText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#B69A6A] px-6 py-3 text-xs font-semibold tracking-wider text-[#080A0C] uppercase transition-colors hover:bg-[#C7AC7C] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#20262B] bg-[#121619] px-4 py-2.5 text-xs font-medium text-[#F5F5F3] transition-colors hover:border-[#B69A6A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B69A6A]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#C5CBD0]" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreparedUrl(null)}
                    className="min-h-[44px] px-3 text-xs text-[#C5CBD0] underline-offset-4 hover:text-[#F5F5F3] hover:underline cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
