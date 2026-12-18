import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PiCheckBold, PiWarningCircleBold, PiSpinnerGap, PiLockSimple } from 'react-icons/pi';
import PageHero from '../components/page/PageHero';
import Field from '../components/shell/Field';
import Button from '../components/shell/Button';
import Mascot from '../components/Mascot';
import { getReferral } from '../lib/referral';
import { siteOffer } from '../content/site';
import '../pages/CalculatorPage.css';
import './SitesPage.css';

const LEAD_ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT;
// A Yoco payment link for the fixed fee. Until Adakin's Yoco account exists, orders
// are captured and the payment link is sent by hand.
const PAYMENT_URL = import.meta.env.VITE_SITES_PAYMENT_URL;
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

const designs = [
  { id: 'editorial', name: 'Editorial', note: 'Light, calm, a serif headline. Speakers, authors, consultants.' },
  { id: 'studio', name: 'Studio', note: 'Dark and bold, big type. Creatives, founders, tech.' },
  { id: 'warm', name: 'Warm', note: 'Soft colours, rounded, friendly. Coaches, wellness, community.' },
];

const steps = [
  { name: 'Choose and tell us', body: 'Pick a design and fill in the short form: what you do, your links, and the domain you want.' },
  { name: 'Pay once', body: `${siteOffer.price}, upfront, through Yoco. Card or instant EFT. No monthly subscription.` },
  { name: 'Send your content', body: 'Your bio, a photo and your services. We send a simple checklist and help you with the wording.' },
  { name: 'Go live', body: `Your site is live ${siteOffer.delivery} after we have your content, with one round of changes.` },
];


const DesignPreview = ({ id }) => (
  <div className={`site-preview site-preview--${id}`} aria-hidden="true">
    <div className="site-preview__bar"><span /><span /><span /></div>
    <div className="site-preview__body">
      <span className="site-preview__photo" />
      <span className="site-preview__title" />
      <span className="site-preview__line" />
      <span className="site-preview__line site-preview__line--short" />
      <span className="site-preview__button" />
    </div>
  </div>
);

const SitesPage = () => {
  const [searchParams] = useSearchParams();
  const ref = (searchParams.get('ref') || '').slice(0, 60);
  const [values, setValues] = useState({ name: '', email: '', phone: '', brand: '', whatYouDo: '', design: designs[0].id, domain: '', links: '' });
  const [touched, setTouched] = useState({});
  const [state, setState] = useState('idle');

  const errors = {
    name: values.name.trim().length < 2 ? 'Tell us your name.' : null,
    email: !isEmail(values.email) ? 'Enter a valid email.' : null,
    phone: values.phone && !/^[+\d][\d\s()-]{7,}$/.test(values.phone) ? 'Check the number.' : null,
    whatYouDo: values.whatYouDo.trim().length < 3 ? 'One line is enough.' : null,
  };
  const isValid = Object.values(errors).every((error) => !error);

  const update = (field) => (event) => setValues((current) => ({ ...current, [field]: event.target.value }));
  const touch = (field) => () => setTouched((current) => ({ ...current, [field]: true }));

  const submit = async (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, phone: true, whatYouDo: true });
    if (!isValid) return;
    setState('submitting');

    const name = values.name.trim();
    const payload = {
      contact: {
        name,
        email: values.email.trim(),
        company: values.brand.trim() || `${name} (personal site)`,
        phone: values.phone.trim(),
        message: [`What they do: ${values.whatYouDo.trim()}`, `Design: ${values.design}`, `Domain: ${values.domain.trim() || 'needs one'}`, values.links.trim() && `Links: ${values.links.trim()}`].filter(Boolean).join('\n'),
      },
      source: 'website-sites',
      marketingConsent: { granted: false },
      calculator: { kind: 'site-order', price: siteOffer.price, design: values.design, domain: values.domain.trim(), ref, referral: getReferral() },
    };

    if (!LEAD_ENDPOINT) {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setState('preview');
      return;
    }

    try {
      const response = await fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Site order failed with ${response.status}`);
      setState('success');
    } catch {
      setState('error');
    }
  };

  return (
    <>
      <PageHero
        label={ref ? 'Liked the site you just saw?' : 'Personal websites'}
        title={`Your own website, live in ${siteOffer.delivery}.`}
        intro="For speakers, coaches, founders and creatives who need a proper home online. One page, one fixed price."
        mascot="point"
      >
        <Button href="#order">Get my website</Button>
        <Button href="#designs" variant="ghost">See the designs</Button>
      </PageHero>

      <section className="page-section">
        <div className="container sites-offer">
          <div className="sites-offer__price reveal">
            <p className="sites-offer__figure">{siteOffer.price}</p>
            <p className="sites-offer__note">{siteOffer.priceNote}</p>
            <Button href="#order" size="lg">Get my website</Button>
          </div>
          <div className="sites-offer__includes reveal">
            <h2>What you get</h2>
            <ul>
              {siteOffer.includes.map((item) => <li key={item}><PiCheckBold aria-hidden="true" /> {item}</li>)}
            </ul>
            <p className="sites-offer__why">How it costs {siteOffer.price}: one page, three ready designs and a set process, so your time goes into your words, not our setup. You see it and ask for changes before it goes live.</p>
            <p className="sites-offer__not">Not included: extra pages, a blog or an online shop, logo design, or writing all your copy from scratch. Need more? <Link to="/contact">Talk to us</Link>.</p>
          </div>
        </div>
      </section>

      <section className="page-section page-section--tint" id="designs">
        <div className="container">
          <h2 className="reveal">Three designs. Your words and photos.</h2>
          <p className="page-lede reveal">Each one is built to load fast on a phone and look sharp on a laptop. We set it up in your colours.</p>
          <div className="sites-designs">
            {designs.map((design, index) => (
              <button
                key={design.id}
                type="button"
                className={`sites-design reveal ${values.design === design.id ? 'is-active' : ''}`}
                style={{ '--index': index }}
                aria-pressed={values.design === design.id}
                onClick={() => setValues((current) => ({ ...current, design: design.id }))}
              >
                <DesignPreview id={design.id} />
                <strong>{design.name}</strong>
                <span>{design.note}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="reveal">How it works</h2>
          <ol className="sites-steps">
            {steps.map((step, index) => (
              <li key={step.name} className="reveal" style={{ '--index': index }}>
                <span className="sites-steps__number">{index + 1}</span>
                <h3>{step.name}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section page-section--tint" id="order">
        <div className="container calc-lead__inner">
          <div className="reveal">
            <h2>Get your website</h2>
            <p className="page-lede">Fill this in and you are booked. Your {siteOffer.delivery} start once we have your payment and your content.</p>
            <p className="page-note"><PiLockSimple aria-hidden="true" /> Payment is through Yoco. We never see or store your card details.</p>
          </div>

          {state === 'success' || state === 'preview' ? (
            <div className="calc-lead__done sites-done" role="status">
              <Mascot pose="thumbs" className="sites-done__mascot" decorative />
              <div>
                <strong>{state === 'success' ? 'You are booked in.' : 'Preview build: nothing was sent.'}</strong>
                {PAYMENT_URL ? (
                  <>
                    <p>Last step: pay {siteOffer.price} to lock in your slot. We start as soon as it clears.</p>
                    <Button href={PAYMENT_URL} target="_blank" rel="noreferrer">Pay {siteOffer.price} with Yoco</Button>
                  </>
                ) : (
                  <p>We will send your secure Yoco payment link and content checklist the same working day.</p>
                )}
              </div>
            </div>
          ) : (
            <form className="calc-lead__form" onSubmit={submit} noValidate>
              <div className="calc__pair">
                <Field label="Your name" id="site-name" autoComplete="name" value={values.name} onChange={update('name')} onBlur={touch('name')} error={touched.name && errors.name} />
                <Field label="Brand or business name (optional)" id="site-brand" autoComplete="organization" value={values.brand} onChange={update('brand')} />
              </div>
              <div className="calc__pair">
                <Field label="Email" id="site-email" type="email" autoComplete="email" value={values.email} onChange={update('email')} onBlur={touch('email')} error={touched.email && errors.email} />
                <Field label="Phone or WhatsApp (optional)" id="site-phone" type="tel" autoComplete="tel" value={values.phone} onChange={update('phone')} onBlur={touch('phone')} error={touched.phone && errors.phone} />
              </div>
              <Field label="What do you do, in one line?" id="site-what" placeholder="e.g. Leadership coach for women in finance" value={values.whatYouDo} onChange={update('whatYouDo')} onBlur={touch('whatYouDo')} error={touched.whatYouDo && errors.whatYouDo} />
              <div className="calc__pair">
                <Field label="Design" id="site-design">
                  <select id="site-design" value={values.design} onChange={update('design')}>
                    {designs.map((design) => <option key={design.id} value={design.id}>{design.name}</option>)}
                  </select>
                </Field>
                <Field label="Domain you have or want (optional)" id="site-domain" placeholder="e.g. yourname.co.za" value={values.domain} onChange={update('domain')} />
              </div>
              <Field label="Links to include (optional)" id="site-links">
                <textarea id="site-links" className="ui-field__input" rows={3} placeholder="LinkedIn, Instagram, booking link..." value={values.links} onChange={update('links')} />
              </Field>
              {state === 'error' && <p className="calc-lead__error" role="alert"><PiWarningCircleBold aria-hidden="true" /> That did not go through. Try again, or email hello@adakindigital.com.</p>}
              <Button type="submit" disabled={state === 'submitting'}>
                {state === 'submitting' ? <><PiSpinnerGap className="spin" aria-hidden="true" /> Booking</> : 'Book my website'}
              </Button>
              <p className="calc-lead__small">We use these details only to build your site and contact you about it. See our <Link to="/privacy">privacy notice</Link>.</p>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default SitesPage;
