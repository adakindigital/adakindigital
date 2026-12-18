import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { whatsappLink } from '../lib/whatsapp';
import Button from './shell/Button';
import Mascot from './Mascot';
import { solutions } from '../content/site';
import './SiteFooter.css';

const SiteFooter = () => {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  // Pages that end on their own ask (a form or a price band) skip the footer one.
  const ownAsk = ['/sites', '/websites', '/platforms', '/apps', '/systems', '/contact', '/workflow-audit'];
  // Business-system pages get the audit ask; everything else gets the general one.
  const systemsFamily = ['/solutions', '/how-it-works', '/pricing', '/demo', '/calculator', '/insights', '/case-study'];
  const showCta = !ownAsk.includes(pathname);
  const isSystems = systemsFamily.some((path) => pathname.startsWith(path));

  return (
    <footer className="site-footer">
      <div className="container">
        {showCta && (
          <div className="site-footer__cta reveal">
            <div className="site-footer__cta-copy">
              {isSystems ? (
                <>
                  <h2>Show us the process that eats your week.</h2>
                  <p>Two working sessions, a map of how it runs today, what it costs you, and a fixed quote.</p>
                  <div className="site-footer__cta-actions">
                    <Button to="/workflow-audit" size="lg">Book a Workflow Audit</Button>
                    <Button to="/pricing#estimate" variant="ghost" size="lg">Get a quick estimate</Button>
                  </div>
                </>
              ) : (
                <>
                  <h2>Not sure what you need yet?</h2>
                  <p>Tell us what you are trying to do, in your own words. We reply the same working day.</p>
                  <div className="site-footer__cta-actions">
                    <Button to="/contact" size="lg">Start a project</Button>
                    <Button href={whatsappLink(pathname === '/' ? 'home' : pathname.slice(1))} variant="ghost" size="lg" target="_blank" rel="noreferrer">WhatsApp us</Button>
                  </div>
                </>
              )}
            </div>
            <Mascot pose="wave" className="site-footer__mascot" />
          </div>
        )}

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__name"><span className="brand-mark" aria-hidden="true" /> Adakin Digital</Link>
            <p>Websites, online platforms and business systems, designed, built and looked after by one South African team.</p>
            <a className="site-footer__mail" href="mailto:hello@adakindigital.com">hello@adakindigital.com</a>
          </div>
          <nav aria-label="What we build">
            <p className="site-footer__heading">What we build</p>
            <Link to="/sites">Websites</Link>
            <Link to="/platforms">Platforms</Link>
            <Link to="/systems">Business systems</Link>
            {Object.values(solutions).map((solution) => (
              <Link key={solution.slug} to={`/solutions/${solution.slug}`}>{solution.label}</Link>
            ))}
          </nav>
          <nav aria-label="Company">
            <p className="site-footer__heading">Company</p>
            <Link to="/pricing">Pricing</Link>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/calculator">Cost of Paper calculator</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <nav aria-label="Legal">
            <p className="site-footer__heading">Legal</p>
            <Link to="/privacy">Privacy and POPIA</Link>
            <Link to="/privacy#opt-out">Unsubscribe or opt out</Link>
            <Link to="/privacy#paia">PAIA manual</Link>
          </nav>
        </div>

        <div className="site-footer__base">
          <p>&copy; {year} Adakin Digital (Pty) Ltd. Prices exclude VAT unless stated.</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
