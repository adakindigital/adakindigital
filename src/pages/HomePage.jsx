import React from 'react';
import { Link } from 'react-router-dom';
import {
  PiArrowRight, PiChatCircleText, PiPencilSimpleLine, PiRocketLaunch, PiWrench,
  PiFileText, PiMicrosoftExcelLogo, PiWhatsappLogo, PiCheckBold, PiSparkle,
} from 'react-icons/pi';
import Button from '../components/shell/Button';
import Founders from '../components/Founders';
import Mascot from '../components/Mascot';
import { STARTING_PRICE, siteOffer } from '../content/site';
import './HomePage.css';

const img = (path) => `${import.meta.env.BASE_URL}${path}`;

const steps = [
  { icon: PiChatCircleText, title: 'You tell us', body: 'A call or a short form. No tech words needed.' },
  { icon: PiPencilSimpleLine, title: 'We design it', body: 'You see how it will look and work before we build.' },
  { icon: PiRocketLaunch, title: 'We build and launch', body: 'Live on your own domain, or on your team’s screens.' },
  { icon: PiWrench, title: 'We keep it running', body: 'Hosting, updates and fixes, by the same people.' },
];

const BrowserFrame = ({ src, alt, url }) => (
  <div className="frame-browser">
    <div className="frame-browser__bar" aria-hidden="true"><span /><span /><span />{url && <em>{url}</em>}</div>
    <img src={src} alt={alt} loading="lazy" width="1280" height="800" />
  </div>
);

const PhoneFrame = ({ src, alt, className = '', priority = false }) => (
  <div className={`frame-phone ${className}`}>
    <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} width="540" height="1168" />
  </div>
);

const HomePage = () => (
  <>
    <section className="land-hero">
      <div className="container land-hero__grid">
        <div className="land-hero__copy">
          <h1>We build software.</h1>
          <p>Websites, online platforms and business systems for South African people and companies, designed, built and looked after by one team.</p>
          <div className="land-hero__actions">
            <Button href="#build" size="lg">See what we build</Button>
            <Button to="/contact" variant="ghost" size="lg">Tell us what you need</Button>
          </div>
        </div>

        <div className="land-hero__stage" aria-hidden="true">
          <div className="land-hero__backdrop" />
          <div className="land-hero__browser"><BrowserFrame src={img('work/thabang.webp')} alt="" /></div>
          <PhoneFrame src={img('work/trinity-home-m.webp')} alt="" className="land-hero__phone" priority />
          <div className="land-hero__chip">
            <PiCheckBold /> <span><strong>Quote approved</strong> R1,025,152</span>
          </div>
          <Mascot pose="hologram" priority decorative className="land-hero__mascot" />
        </div>
      </div>
    </section>

    <section className="land-doors" id="build">
      <div className="container">
        <h2 className="reveal">What are you looking for?</h2>
        <div className="doors">
          <Link to="/sites" className="door door--site reveal">
            <div className="door__visual">
              <BrowserFrame src={img('work/thabang.webp')} alt="The website we designed for therapist Thabang Mashigo" />
            </div>
            <div className="door__copy">
              <h3>A website</h3>
              <p>A proper home online for you or your small business, live in {siteOffer.delivery}.</p>
              <div className="door__foot">
                <span className="door__price">{siteOffer.price}, once-off</span>
                <span className="door__go">Websites <PiArrowRight aria-hidden="true" /></span>
              </div>
            </div>
          </Link>

          <Link to="/platforms" className="door door--app reveal" style={{ '--index': 1 }}>
            <div className="door__visual door__visual--phones">
              <PhoneFrame src={img('work/trinity-sessions-m.webp')} alt="Trinity Healing Room's sessions, on a phone" className="door__phone door__phone--back" />
              <PhoneFrame src={img('work/trinity-home-m.webp')} alt="Trinity Healing Room's booking platform, on a phone" className="door__phone" />
            </div>
            <div className="door__copy">
              <h3>An online platform</h3>
              <p>Something your customers sign in to, book and pay through. Like the booking platform we built and run for Trinity Healing Room.</p>
              <div className="door__foot">
                <span className="door__price">Priced per project</span>
                <span className="door__go">Platforms <PiArrowRight aria-hidden="true" /></span>
              </div>
            </div>
          </Link>

          <Link to="/systems" className="door door--system reveal" style={{ '--index': 2 }}>
            <div className="door__copy">
              <h3>A system for your business</h3>
              <p>For the paper forms, spreadsheets and WhatsApp groups your team runs on. Quotes, applications, job cards, with AI where it helps.</p>
              <div className="door__foot">
                <span className="door__price">From {STARTING_PRICE}</span>
                <span className="door__go">Business systems <PiArrowRight aria-hidden="true" /></span>
              </div>
            </div>
            <div className="door__visual door__visual--diagram" aria-hidden="true">
              <ul className="mini-sources">
                <li><PiFileText /> Paper forms</li>
                <li><PiMicrosoftExcelLogo /> Spreadsheets</li>
                <li><PiWhatsappLogo /> WhatsApp groups</li>
              </ul>
              <span className="mini-arrow"><PiArrowRight /></span>
              <div className="mini-system">
                <span className="brand-mark" />
                <strong>One system</strong>
                <span><PiSparkle /> AI reads and drafts</span>
                <span><PiCheckBold /> People approve</span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>

    <section className="land-work">
      <div className="container land-work__grid">
        <div className="land-work__copy">
          <h2 className="reveal">Real work, live now</h2>
          <Link className="work-card reveal" to="/platforms#trinity">
            <img src={img('work/trinity-mark.webp')} alt="" width="64" height="64" />
            <div>
              <h3>Trinity Healing Room <PiArrowRight aria-hidden="true" /></h3>
              <p>Bookings, payments and private video sessions for a wellness sanctuary for women in leadership.</p>
            </div>
          </Link>
          <Link className="work-card reveal" to="/case-study/entryflow" style={{ '--index': 1 }}>
            <img src={img('products/entryflow-logo.svg')} alt="" width="64" height="64" />
            <div>
              <h3>EntryFlow <PiArrowRight aria-hidden="true" /></h3>
              <p>Event registration, check-in and surveys, replacing the clipboard at the door.</p>
            </div>
          </Link>
        </div>
        <div className="land-work__shots reveal" aria-hidden="true">
          <div className="land-work__browser"><BrowserFrame src={img('work/trinity-home.webp')} alt="" url="trinityhealingroom.co.za" /></div>
          <PhoneFrame src={img('work/trinity-sessions-m.webp')} alt="" className="land-work__phone" />
        </div>
      </div>
    </section>

    <Founders page="home" />

    <section className="land-steps">
      <div className="container">
        <h2 className="reveal">How it works</h2>
        <ol className="steps-line">
          {steps.map((step, index) => (
            <li key={step.title} className="steps-line__step reveal" style={{ '--index': index }}>
              <span className="steps-line__icon" aria-hidden="true"><step.icon /></span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </>
);

export default HomePage;
