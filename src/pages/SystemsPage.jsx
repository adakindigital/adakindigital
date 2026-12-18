import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PiFileText, PiMicrosoftExcelLogo, PiEnvelopeSimple, PiWhatsappLogo, PiArrowRight,
  PiCheckBold, PiXBold, PiSparkle, PiUser, PiGearSix,
} from 'react-icons/pi';

const actorIcon = { person: PiUser, system: PiGearSix, ai: PiSparkle };
const actorLabel = { person: 'A person', system: 'The system', ai: 'AI' };
import Button from '../components/shell/Button';
import Mascot from '../components/Mascot';
import ProductDemo from '../components/ProductDemo';
import { howItWorks, solutions, fits, fitsProblem, STARTING_PRICE, AUDIT_PRICE } from '../content/site';
import './SystemsPage.css';

const sources = [
  { icon: PiFileText, label: 'Paper forms' },
  { icon: PiMicrosoftExcelLogo, label: 'Spreadsheets' },
  { icon: PiEnvelopeSimple, label: 'The shared inbox' },
  { icon: PiWhatsappLogo, label: 'WhatsApp groups' },
];

const comparison = [
  { row: 'Fits how you work', saas: 'You adapt to it', bespoke: 'Yes', adakin: 'Built around your process' },
  { row: 'Upfront cost', saas: 'Low', bespoke: 'R250k and up', adakin: `From ${STARTING_PRICE.replace(',000', 'k')}, fixed` },
  { row: 'First process live', saas: 'Days', bespoke: 'Months', adakin: '3 to 6 weeks' },
  { row: 'Ongoing cost', saas: 'Per user, forever', bespoke: 'Retainer', adakin: 'Support sized to your system' },
  { row: 'AI where it helps', saas: 'Their features', bespoke: 'Extra project', adakin: 'Built into your process' },
  { row: 'You own it', saas: false, bespoke: true, adakin: true },
];

const Cell = ({ value }) => {
  if (value === true) return <PiCheckBold className="sys-compare__yes" aria-label="Yes" />;
  if (value === false) return <PiXBold className="sys-compare__no" aria-label="No" />;
  return value;
};

const FitsTabs = () => {
  const [active, setActive] = useState(1);
  const fit = fits[active];

  const onKey = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const next = (active + (event.key === 'ArrowRight' ? 1 : fits.length - 1)) % fits.length;
    setActive(next);
    document.getElementById(`fit-tab-${next}`)?.focus();
  };

  return (
    <div className="fits">
      <div className="fits__tabs" role="tablist" aria-label="Three companies" onKeyDown={onKey}>
        {fits.map((item, index) => (
          <button
            key={item.company}
            id={`fit-tab-${index}`}
            role="tab"
            aria-selected={index === active}
            aria-controls="fit-panel"
            tabIndex={index === active ? 0 : -1}
            className={`fits__tab ${index === active ? 'is-active' : ''}`}
            onClick={() => setActive(index)}
          >
            <strong>{item.company}</strong>
            <span>{item.fit}</span>
          </button>
        ))}
      </div>
      <div className="fits__panel" id="fit-panel" role="tabpanel" aria-labelledby={`fit-tab-${active}`} key={fit.company}>
        <div className="fits__about">
          <p className="fits__example">Made-up example, not a client</p>
          <p className="fits__who">{fit.who}</p>
          <p className="fits__why">{fit.why}</p>
        </div>
        <div className="fits__built">
          <p className="fits__built-title">How their quotes flow now</p>
          <ol className="fit-flow">
            {fit.flow.map((item, index) => {
              const Icon = actorIcon[item.by];
              return (
                <li key={item.step} className={`fit-flow__step fit-flow__step--${item.by}`} style={{ '--index': index }}>
                  <span className="fit-flow__icon" aria-hidden="true"><Icon /></span>
                  <span className="fit-flow__text">{item.step}</span>
                  <span className="fit-flow__by">{actorLabel[item.by]}</span>
                </li>
              );
            })}
          </ol>
          <p className="fits__result">{fit.result}</p>
        </div>
      </div>
    </div>
  );
};

const SystemsPage = () => {
  const { quoting, applications, 'ai-automation': ai, operations } = solutions;

  return (
    <>
      <section className="sys-hero">
        <div className="container sys-hero__grid">
          <div className="sys-hero__copy">
            <h1>We take the manual work out of how your business runs.</h1>
            <p>Systems built around how your team already works, with AI doing the reading and drafting where it helps.</p>
            <div className="sys-hero__actions">
              <Button to="/pricing#estimate" size="lg">Get a quick estimate</Button>
              <Button to="/demo" variant="ghost" size="lg">Watch the demo</Button>
            </div>
          </div>
          <div className="sys-hero__stage">
            <div className="sys-hero__backdrop" aria-hidden="true" />
            <div className="sys-hero__demo"><ProductDemo variant="quoting" compact /></div>
            <Mascot pose="point" priority className="sys-hero__mascot" />
          </div>
        </div>
      </section>

      <section className="sys-converge">
        <div className="container">
          <div className="sys-converge__band reveal">
            <h2>Same steps. Same sign-offs. Without the retyping.</h2>
            <div className="sys-converge__flow">
              <ul className="sys-converge__sources">
                {sources.map((source, index) => (
                  <li key={source.label} style={{ '--index': index }}>
                    <source.icon aria-hidden="true" />
                    {source.label}
                  </li>
                ))}
              </ul>
              <PiArrowRight className="sys-converge__arrow" aria-hidden="true" />
              <div className="sys-converge__system">
                <span className="brand-mark" aria-hidden="true" />
                <div>
                  <strong>One system</strong>
                  <span>Shaped to your workflow</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sys-fits">
        <div className="container">
          <div className="sys-fits__head reveal">
            <p className="section-label">{fitsProblem.label}</p>
            <h2>{fitsProblem.title}</h2>
            <p className="lede">{fitsProblem.intro}</p>
          </div>
          <div className="reveal"><FitsTabs /></div>
          <p className="sys-fits__note">Made-up companies to show the thinking. Yours gets designed the same way.</p>
        </div>
      </section>

      <section className="sys-solutions">
        <div className="container">
          <h2 className="reveal">Built for the processes that run your business.</h2>
          <div className="bento">
            <Link to={`/solutions/${quoting.slug}`} className="bento__cell bento__cell--quoting reveal">
              <span className="bento__audience">{quoting.audience}</span>
              <h3>{quoting.label}</h3>
              <p>{quoting.headline}</p>
              <div className="bento__quote" aria-hidden="true">
                <div><span>Pipe and fittings</span><strong>R782,400</strong></div>
                <div><span>Delivery, zone 3</span><strong>R18,500</strong></div>
                <div><span>Your mark-up</span><strong>R224,252</strong></div>
                <div className="is-flag">Discount applied: sent to a manager for approval</div>
              </div>
              <ol className="bento__flow" aria-label="Typical stages">
                {quoting.flow.map((stage) => <li key={stage}>{stage}</li>)}
              </ol>
              <span className="bento__more">Explore quoting <PiArrowRight aria-hidden="true" /></span>
            </Link>
            <Link to={`/solutions/${applications.slug}`} className="bento__cell reveal" style={{ '--index': 1 }}>
              <span className="bento__audience">{applications.audience}</span>
              <h3>{applications.label}</h3>
              <p>{applications.headline}</p>
              <span className="bento__more">Explore applications <PiArrowRight aria-hidden="true" /></span>
            </Link>
            <Link to={`/solutions/${ai.slug}`} className="bento__cell bento__cell--ai reveal" style={{ '--index': 2 }}>
              <PiSparkle className="bento__spark" aria-hidden="true" />
              <span className="bento__audience">{ai.audience}</span>
              <h3>{ai.label}</h3>
              <p>{ai.headline}</p>
              <div className="bento__handoff" aria-hidden="true">
                <span>AI reads</span><span>AI drafts</span><span className="is-person">A person approves</span>
              </div>
              <span className="bento__more">Explore AI &amp; automation <PiArrowRight aria-hidden="true" /></span>
            </Link>
            <Link to={`/solutions/${operations.slug}`} className="bento__cell reveal" style={{ '--index': 3 }}>
              <span className="bento__audience">{operations.audience}</span>
              <h3>{operations.label}</h3>
              <p>{operations.headline}</p>
              <span className="bento__more">Explore job cards <PiArrowRight aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sys-steps">
        <div className="container sys-steps__grid">
          <div className="sys-steps__intro">
            <h2 className="reveal">Map it. Build it. Run it.</h2>
            <p className="lede reveal">One process first, live in weeks. The next one costs less, because the foundations are already there.</p>
            <Button to="/how-it-works" variant="ghost">See the full process</Button>
            <div className="sys-steps__mascot reveal"><Mascot pose="hologram" /></div>
          </div>
          <ol className="sys-steps__list">
            {howItWorks.map((step, index) => (
              <li key={step.name} className="sys-step reveal">
                <span className="sys-step__num" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3>{step.name} <span>{step.duration}</span></h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sys-compare">
        <div className="container">
          <h2 className="reveal">The fit of custom software, without the custom-software price.</h2>
          <div className="sys-compare__table reveal" role="table" aria-label="Comparison of software options">
            <div className="sys-compare__row sys-compare__row--head" role="row">
              <span role="columnheader"><span className="visually-hidden">Feature</span></span>
              <span role="columnheader">Off-the-shelf software</span>
              <span role="columnheader">Typical custom build</span>
              <span role="columnheader" className="sys-compare__adakin">Adakin</span>
            </div>
            {comparison.map((item) => (
              <div key={item.row} className="sys-compare__row" role="row">
                <span role="rowheader">{item.row}</span>
                <span role="cell" data-label="Off-the-shelf"><Cell value={item.saas} /></span>
                <span role="cell" data-label="Custom build"><Cell value={item.bespoke} /></span>
                <span role="cell" data-label="Adakin" className="sys-compare__adakin"><Cell value={item.adakin} /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sys-price">
        <div className="container">
          <div className="sys-price__band reveal">
            <Mascot pose="palm" className="sys-price__mascot" />
            <div className="sys-price__figure-wrap">
              <p className="sys-price__figure"><span>from</span> {STARTING_PRICE}</p>
              <p className="sys-price__note">A system built around your process. Fixed price, paid in milestones.</p>
            </div>
            <div className="sys-price__side">
              <p>See a price range in two minutes. When you are ready, a {AUDIT_PRICE} Workflow Audit gives you a fixed quote, credited in full to your build.</p>
              <div className="sys-price__actions">
                <Button to="/pricing#estimate">Get a quick estimate</Button>
                <Button to="/workflow-audit" variant="ghost">Book a Workflow Audit</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SystemsPage;
