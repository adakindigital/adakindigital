import React from 'react';
import {
  PiLightbulb, PiPencilSimpleLine, PiCode, PiStorefront, PiShieldCheck,
  PiDeviceMobile, PiBrowser, PiUserCircle, PiCreditCard, PiChartBar, PiSparkle,
} from 'react-icons/pi';
import Button from '../components/shell/Button';
import Mascot from '../components/Mascot';
import LeadForm from '../components/LeadForm';
import './PlatformsPage.css';

const img = (path) => `${import.meta.env.BASE_URL}${path}`;

const journey = [
  { icon: PiLightbulb, title: 'Idea', body: 'We work out what the first version must do, and what can wait.' },
  { icon: PiPencilSimpleLine, title: 'Design', body: 'You click through the screens before any code is written.' },
  { icon: PiCode, title: 'Build', body: 'A preview you can click through every week.' },
  { icon: PiStorefront, title: 'Launch', body: 'Live on your own domain, with payments and email set up.' },
  { icon: PiShieldCheck, title: 'Run', body: 'Hosting, updates and fixes once people are using it.' },
];

const included = [
  { icon: PiDeviceMobile, label: 'Works on any phone' },
  { icon: PiBrowser, label: 'Bookings and calendars' },
  { icon: PiUserCircle, label: 'Sign-in and accounts' },
  { icon: PiCreditCard, label: 'Payments' },
  { icon: PiChartBar, label: 'Admin dashboard' },
  { icon: PiSparkle, label: 'AI features' },
];

const stages = ['Just an idea', 'I have designs or a plan', 'Something already exists'];

const PlatformsPage = () => {
  return (
    <>
      <section className="apps-hero">
        <div className="container apps-hero__grid">
          <div className="apps-hero__copy">
            <h1>Platforms your customers sign in to</h1>
            <p>Bookings, payments, accounts and dashboards on the web, designed, built and run by us.</p>
            <div className="apps-hero__actions">
              <Button href="#idea" size="lg">Tell us your idea</Button>
              <Button href="#trinity" variant="ghost" size="lg">See our work</Button>
            </div>
          </div>
          <div className="apps-hero__stage" aria-hidden="true">
            <div className="frame-browser apps-hero__browser">
              <div className="frame-browser__bar"><span /><span /><span /><em>trinityhealingroom.co.za</em></div>
              <img src={img('work/trinity-home.webp')} alt="" width="1280" height="800" />
            </div>
            <div className="frame-phone apps-hero__phone"><img src={img('work/trinity-sessions-m.webp')} alt="" width="540" height="1168" /></div>
          </div>
        </div>
      </section>

      <section className="apps-journey">
        <div className="container">
          <h2 className="reveal">From idea to launch</h2>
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

      <section className="apps-case" id="trinity">
        <div className="container apps-case__grid">
          <div className="apps-case__shots reveal">
            <div className="frame-browser">
              <div className="frame-browser__bar" aria-hidden="true"><span /><span /><span /><em>trinityhealingroom.co.za/services</em></div>
              <img src={img('work/trinity-sessions.webp')} alt="Trinity Healing Room's sessions page, with prices per session" loading="lazy" width="1280" height="800" />
            </div>
            <div className="frame-phone apps-case__phone"><img src={img('work/trinity-home-m.webp')} alt="Trinity Healing Room's homepage on a phone" loading="lazy" width="540" height="1168" /></div>
          </div>
          <div className="apps-case__copy reveal">
            <img className="apps-case__icon" src={img('work/trinity-mark.webp')} alt="" width="72" height="72" />
            <h2>Trinity Healing Room</h2>
            <p>A booking platform for a wellness sanctuary for women in leadership. Members choose a session, pay online, and meet their practitioner on a private video call inside the platform.</p>
            <ul className="apps-case__facts">
              <li><strong>Bookings, payments and video</strong> in one place</li>
              <li><strong>Three portals</strong> for members, practitioners and the admin team</li>
              <li><strong>Run by us:</strong> hosting, updates and support</li>
            </ul>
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
            <p className="reveal">A few lines is enough. We reply the same working day, and send a rough range within two. Fixed price for the agreed scope, and you click through the design before you pay for the build.</p>
            <div className="apps-idea__mascot reveal"><Mascot pose="arms" /></div>
          </div>
          <LeadForm
            source="website-platforms"
            submitLabel="Send my idea"
            options={stages}
            optionsLabel="Where are you with it?"
            companyOptional
            messageLabel="What should it do?"
          />
        </div>
      </section>
    </>
  );
};

export default PlatformsPage;
