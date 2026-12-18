import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './shell/Button';
import Mascot from './Mascot';
import { solutions } from '../content/site';
import './SiteFooter.css';

const SiteFooter = () => {
  const year = new Date().getFullYear();
  // Personal-site buyers are not the audit audience, so that page keeps its own ask.
  // Pages that already end on their own ask (home price band, audit booking, contact form) skip this one.
  const showCta = !['/', '/sites', '/contact', '/workflow-audit'].includes(useLocation().pathname);

  return (
    <footer className="site-footer">
      <div className="container">
        {showCta && (
          <div className="site-footer__cta reveal">
            <div className="site-footer__cta-copy">
              <h2>Show us the process that eats your week.</h2>
              <p>Two working sessions, a map of how it runs today, what it costs you, and a fixed quote.</p>
              <div className="site-footer__cta-actions">
                <Button to="/workflow-audit" size="lg">Book a Workflow Audit</Button>
                <Button to="/pricing#estimate" variant="ghost" size="lg">Get a quick estimate</Button>
              </div>
            </div>
            <Mascot pose="wave" className="site-footer__mascot" />
          </div>
        )}

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__name"><span className="brand-mark" aria-hidden="true" /> Adakin Digital</Link>
            <p>Business systems and AI automation, built around how South African teams already work.</p>
            <a className="site-footer__mail" href="mailto:hello@adakindigital.com">hello@adakindigital.com</a>
          </div>
          <nav aria-label="Solutions">
            <p className="site-footer__heading">Solutions</p>
            {Object.values(solutions).map((solution) => (
              <Link key={solution.slug} to={`/solutions/${solution.slug}`}>{solution.label}</Link>
            ))}
          </nav>
          <nav aria-label="Company">
            <p className="site-footer__heading">Company</p>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/calculator">Cost of Paper calculator</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <nav aria-label="More">
            <p className="site-footer__heading">Also from us</p>
            <Link to="/sites">Personal websites</Link>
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
