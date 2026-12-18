import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PiEnvelopeSimple, PiWhatsappLogo, PiPhone } from 'react-icons/pi';
import PageHero from '../components/page/PageHero';
import LeadForm from '../components/LeadForm';
import Founders from '../components/Founders';
import { whatsappLink } from '../lib/whatsapp';
import './pages.css';

const needs = {
  website: 'A website',
  platform: 'An online platform',
  app: 'An online platform',
  system: 'A system for my business',
  ai: 'AI or automation',
  other: 'Not sure yet',
};

const ContactPage = () => {
  const [params] = useSearchParams();
  const preset = needs[params.get('need')];

  return (
    <>
      <PageHero title="Tell us what you need" intro="A website, an online platform, a system for your business, or just a question. We reply the same working day." mascot="wave" />
      <section className="page-section">
        <div className="container calc-lead__inner">
          <div className="contact-routes reveal">
            <a href="mailto:hello@adakindigital.com"><PiEnvelopeSimple aria-hidden="true" /><span>hello@adakindigital.com</span></a>
            <a href={whatsappLink('contact')} target="_blank" rel="noreferrer"><PiWhatsappLogo aria-hidden="true" /><span>WhatsApp us</span></a>
            <a href="tel:+27000000000"><PiPhone aria-hidden="true" /><span>Call the office</span></a>
            <p className="page-note">Phone and WhatsApp numbers are placeholders in this preview.</p>
          </div>
          <LeadForm
            source="website-contact"
            submitLabel="Send message"
            options={[...new Set(Object.values(needs))]}
            optionsLabel="What do you need?"
            defaultOption={preset}
            companyOptional
            messageLabel="Tell us a little more"
          />
        </div>
      </section>
      <Founders page="contact" title="Who reads your message" intro="Not a sales team. One of us reads it and replies, usually the same working day." />
    </>
  );
};

export default ContactPage;
