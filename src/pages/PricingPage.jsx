import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiCheckBold, PiPlusBold, PiArrowRight } from 'react-icons/pi';
import PageHero from '../components/page/PageHero';
import Button from '../components/shell/Button';
import EstimateForm from '../components/EstimateForm';
import { entryOffers, pricingFaq, STARTING_PRICE, siteOffer } from '../content/site';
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
        title="What things cost"
        intro="Websites have one fixed price. Platforms and business systems are priced per project, and you can see a range before you talk to anyone. Prices exclude VAT."
        mascot="palm"
      />

      <section className="page-section page-section--tight">
        <div className="container price-doors">
          <Link to="/sites" className="price-door reveal">
            <span className="price-door__what">A website</span>
            <span className="price-door__figure">{siteOffer.price}</span>
            <span className="price-door__note">once-off, live in {siteOffer.delivery}</span>
            <span className="price-door__go">Websites <PiArrowRight aria-hidden="true" /></span>
          </Link>
          <Link to="/platforms#idea" className="price-door reveal" style={{ '--index': 1 }}>
            <span className="price-door__what">An online platform</span>
            <span className="price-door__figure">Quoted</span>
            <span className="price-door__note">a rough range within two working days</span>
            <span className="price-door__go">Tell us your idea <PiArrowRight aria-hidden="true" /></span>
          </Link>
          <a href="#systems" className="price-door price-door--system reveal" style={{ '--index': 2 }}>
            <span className="price-door__what">A business system</span>
            <span className="price-door__figure">from {STARTING_PRICE}</span>
            <span className="price-door__note">fixed price, paid in milestones. See the design before you pay for the build</span>
            <span className="price-door__go">See the options <PiArrowRight aria-hidden="true" /></span>
          </a>
        </div>
      </section>

      <section className="page-section" id="systems">
        <div className="container">
          <h2 className="reveal pricing-systems__title">Business systems</h2>
        </div>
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

    </>
  );
};

export default PricingPage;
