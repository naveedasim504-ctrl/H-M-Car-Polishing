/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServiceFinder } from './components/ServiceFinder';
import { Services } from './components/Services';
import { WhatsAppButton } from './components/WhatsAppButton';
import { SERVICES } from './data/services';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToEnquiryForm = (serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const target =
      document.getElementById('contact-enquiry') ?? document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('enquiry-name') as HTMLInputElement | null;
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#080A0C] text-[#F5F5F3]">
      <CustomCursor />

      <Navbar onGetQuoteClick={() => scrollToEnquiryForm()} />

      <main>
        <Hero
          onExploreServices={() => scrollToSection('services')}
          onContactClick={() => scrollToSection('contact')}
          onSelectService={(serviceTitle) => {
            setSelectedService(serviceTitle);
            const match = SERVICES.find((s) => s.title === serviceTitle);
            scrollToSection(match ? `service-${match.id}` : 'services');
          }}
        />

        <Services onSelectService={(serviceTitle) => scrollToEnquiryForm(serviceTitle)} />

        <ServiceFinder onUseEnquiryForm={(serviceTitle) => scrollToEnquiryForm(serviceTitle)} />

        <Gallery />

        <About />

        <Contact preselectedService={selectedService} />
      </main>

      <Footer />

      <WhatsAppButton />
    </div>
  );
}
