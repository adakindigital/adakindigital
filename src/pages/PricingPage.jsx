import React, { useState } from 'react';
import { PiCheckBold, PiPlusBold } from 'react-icons/pi';
import PageHero from '../components/page/PageHero';
import Button from '../components/shell/Button';
import EstimateForm from '../components/EstimateForm';
import Mascot from '../components/Mascot';
import { entryOffers, pricingFaq, STARTING_PRICE } from '../content/site';
import './pages.css';

const orderedOffers = [...entryOffers].sort((a, b) => Number(Boolean(b.highlight)) - Number(Boolean(a.highlight)));

const OfferCta = ({ offer }) => {
  const variant = offer.highlight ? 'primary' : 'ghost';
  if (offer.to.startsWith('#')) return <Button href={offer.to} variant={variant}>{offer.cta}</Button>;
  return <Button to={offer.to} variant={variant}>{offer.cta}</Button>;
};

const PricingPage = () => {
  const [openQuestion, setOpenQuestion] = useState(0);

  return (
    <>
      <PageHero
        label={`Projects from ${STARTING_PRICE}`}
        title="A fixed price, worked out for your process."
        intro="Every system is shaped to the business it runs, so there is no one-size price list. Get a range in two minutes, then a fixed quote from the Workflow Audit. All prices exclude VAT."
      >
        <Button href="#estimate">Get a quick estimate</Button>
        <Button to="/workflow-audit" variant="ghost">Book a Workflow Audit</Button>
      </PageHero>

      <section className="page-section">
        <div className="container pricing-ladder">
          {orderedOffers.map((offer, index) => (
            <article key={offer.name} className={`pricing-offer reveal ${offer.highlight ? 'pricing-offer--highlight' : ''}`} style={{ '--index': index }}>
              <span className="pricing-offer__tag">{offer.tag}</span>
              <h2>{offer.name}</h2>
              <p className="pricing-offer__price">{offer.price}</p>
              <p className="pricing-offer__note">{offer.priceNote}</p>
              <ul>
                {offer.features.map((feature) => <li key={feature}><PiCheckBold aria-hidden="true" /> {feature}</li>)}
              </ul>
              <OfferCta offer={offer} />
            </article>
          ))}
        </div>
      </section>

      <section className="page-section page-section--tint" id="estimate">
        <div className="container">
          <h2 className="reveal">Quick estimate</h2>
          <p className="page-lede reveal">Six questions. Your range shows as soon as you answer the last one, and nothing is sent unless you ask for a copy.</p>
          <EstimateForm />
        </div>
      </section>

      <section className="page-section">
        <div className="container pricing-faq">
          <h2 className="reveal">Questions we get asked</h2>
          <div className="pricing-faq__list">
            {pricingFaq.map((item, index) => {
              const isOpen = openQuestion === index;
              return (
                <div key={item.q} className={`pricing-faq__item ${isOpen ? 'is-open' : ''}`}>
                  <button onClick={() => setOpenQuestion(isOpen ? -1 : index)} aria-expanded={isOpen}>
                    <span>{item.q}</span>
                    <PiPlusBold aria-hidden="true" />
                  </button>
                  <div className="pricing-faq__answer"><p>{item.a}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-section page-section--tight">
        <div className="container">
          <div className="pricing-aside reveal">
            <Mascot pose="point" />
            <div className="pricing-aside__copy">
              <h2>Just need a personal website?</h2>
              <p>One page for your name or your brand. Fixed price, paid upfront, live in days.</p>
            </div>
            <Button to="/sites" variant="ghost">See personal websites</Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default PricingPage;
