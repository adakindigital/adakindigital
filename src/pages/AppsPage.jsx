import React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  PiLightbulb, PiPencilSimpleLine, PiCode, PiStorefront, PiShieldCheck, PiArrowUpRight,
  PiDeviceMobile, PiBrowser, PiUserCircle, PiCreditCard, PiChartBar, PiSparkle,
} from 'react-icons/pi';
import Button from '../components/shell/Button';
import Mascot from '../components/Mascot';
import LeadForm from '../components/LeadForm';
import './AppsPage.css';

const img = (path) => `${import.meta.env.BASE_URL}${path}`;
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.adakindigital.davar';

const journey = [
  { icon: PiLightbulb, title: 'Idea', body: 'We work out what the first version must do, and what can wait.' },
  { icon: PiPencilSimpleLine, title: 'Design', body: 'You click through the screens before any code is written.' },
  { icon: PiCode, title: 'Build', body: 'Weekly previews on your own phone.' },
  { icon: PiStorefront, title: 'Launch', body: 'We handle the Google Play and App Store listings.' },
  { icon: PiShieldCheck, title: 'Run', body: 'Hosting, updates and fixes once people are using it.' },
];

const included = [
  { icon: PiDeviceMobile, label: 'Android and iPhone' },
  { icon: PiBrowser, label: 'Web app' },
  { icon: PiUserCircle, label: 'Sign-in and accounts' },
  { icon: PiCreditCard, label: 'Payments' },
  { icon: PiChartBar, label: 'Admin dashboard' },
  { icon: PiSparkle, label: 'AI features' },
];

const stages = ['Just an idea', 'I have designs or a plan', 'Something already exists'];

const AppsPage = () => {
  const [params] = useSearchParams();
  const fromDavar = params.get('ref') === 'davar';

  return (
    <>
      <section className="apps-hero">
        <div className="container apps-hero__grid">
          <div className="apps-hero__copy">
            {fromDavar && <p className="section-label">From Davar? We built it.</p>}
            <h1>Apps people actually use</h1>
            <p>We design, build, launch and run mobile and web apps. Davar, our Bible app, is live on Google Play.</p>
            <div className="apps-hero__actions">
              <Button href="#idea" size="lg">Tell us your idea</Button>
              <Button href="#davar" variant="ghost" size="lg">See Davar</Button>
            </div>
          </div>
          <div className="apps-hero__phones" aria-hidden="true">
            <div className="frame-phone apps-hero__phone apps-hero__phone--l"><img src={img('work/davar-scholar.webp')} alt="" width="540" height="1187" /></div>
            <div className="frame-phone apps-hero__phone apps-hero__phone--c"><img src={img('work/davar-reader.webp')} alt="" width="540" height="1187" /></div>
            <div className="frame-phone apps-hero__phone apps-hero__phone--r"><img src={img('work/davar-compare.webp')} alt="" width="540" height="1187" /></div>
          </div>
        </div>
      </section>

      <section className="apps-journey">
        <div className="container">
          <h2 className="reveal">From idea to the app store</h2>
          <ol className="journey">
            {journey.map((step, index) => (
              <li key={step.title} className="journey__step reveal" style={{ '--index': index }}>
                <span className="journey__icon" aria-hidden="true"><step.icon /></span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="apps-davar" id="davar">
        <div className="container apps-davar__grid">
          <div className="apps-davar__shots reveal" aria-hidden="true">
            <div className="frame-phone frame-phone--short"><img src={img('work/davar-lesson.webp')} alt="" loading="lazy" width="540" height="1187" /></div>
            <div className="frame-phone"><img src={img('work/davar-scholar.webp')} alt="" loading="lazy" width="540" height="1187" /></div>
          </div>
          <div className="apps-davar__copy reveal">
            <img className="apps-davar__icon" src={img('products/davar-icon.webp')} alt="" width="72" height="72" />
            <h2>Davar</h2>
            <p>A Bible reader with an AI companion that answers questions in context, plus tools that turn a study into a lesson a teacher can present.</p>
            <ul className="apps-davar__facts">
              <li><strong>Live</strong> on Google Play</li>
              <li><strong>Built</strong> by Adakin, design to launch</li>
              <li><strong>Run</strong> by us: hosting, updates, support</li>
            </ul>
            <div className="apps-davar__links">
              <Button href={PLAY_URL} variant="ghost" target="_blank" rel="noreferrer">Google Play <PiArrowUpRight aria-hidden="true" /></Button>
              <Button href="https://davarapp.co.za" variant="link" target="_blank" rel="noreferrer">davarapp.co.za <PiArrowUpRight aria-hidden="true" /></Button>
            </div>
          </div>
        </div>
      </section>

      <section className="apps-included">
        <div className="container">
          <h2 className="reveal">What we can build into it</h2>
          <ul className="included">
            {included.map((item, index) => (
              <li key={item.label} className="reveal" style={{ '--index': index }}>
                <item.icon aria-hidden="true" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="apps-idea" id="idea">
        <div className="container apps-idea__grid">
          <div className="apps-idea__intro">
            <h2 className="reveal">Tell us your idea</h2>
            <p className="reveal">A few lines is enough. Every app is priced on its own, so we reply within two working days with questions and a rough range.</p>
            <div className="apps-idea__mascot reveal"><Mascot pose="arms" /></div>
          </div>
          <LeadForm
            source="website-apps"
            submitLabel="Send my idea"
            options={stages}
            optionsLabel="Where are you with it?"
            companyOptional
            messageLabel="What should the app do?"
          />
        </div>
      </section>
    </>
  );
};

export default AppsPage;
