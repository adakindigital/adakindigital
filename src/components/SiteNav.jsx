import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PiList, PiX, PiCaretDown } from 'react-icons/pi';
import Button from './shell/Button';
import { solutions } from '../content/site';
import './SiteNav.css';

const SiteNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [menuOpenOn, setMenuOpenOn] = useState(null);
  const isMenuOpen = menuOpenOn === pathname;
  const inSystems = ['/systems', '/solutions', '/how-it-works', '/demo', '/calculator'].some((path) => pathname.startsWith(path));

  useEffect(() => {
    const sentinel = document.getElementById('scroll-sentinel');
    if (!sentinel) return undefined;
    const observer = new IntersectionObserver(([entry]) => setIsScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  return (
    <nav className={`site-nav ${isScrolled ? 'site-nav--scrolled' : ''} ${isMenuOpen ? 'site-nav--open' : ''}`}>
      <div className="container site-nav__inner">
        <Link to="/" className="site-nav__logo" aria-label="Adakin Digital home">
          <span className="brand-mark" aria-hidden="true" />
          <span>Adakin Digital</span>
        </Link>

        <div className="site-nav__links">
          <NavLink to="/sites" className="site-nav__link">Websites</NavLink>
          <NavLink to="/platforms" className="site-nav__link">Platforms</NavLink>
          <div className="site-nav__dropdown">
            <button className={`site-nav__link site-nav__trigger ${inSystems ? 'active' : ''}`} aria-haspopup="true">
              Business systems <PiCaretDown aria-hidden="true" />
            </button>
            <div className="site-nav__menu" role="menu">
              <NavLink to="/systems" className="site-nav__menu-item" role="menuitem" end>
                <strong>Overview</strong>
                <span>How we take the manual work out</span>
              </NavLink>
              {Object.values(solutions).map((solution) => (
                <NavLink key={solution.slug} to={`/solutions/${solution.slug}`} className="site-nav__menu-item" role="menuitem">
                  <strong>{solution.label}</strong>
                  <span>{solution.audience}</span>
                </NavLink>
              ))}
              <div className="site-nav__menu-row">
                <NavLink to="/how-it-works" role="menuitem">How it works</NavLink>
                <NavLink to="/demo" role="menuitem">Live demo</NavLink>
                <NavLink to="/calculator" role="menuitem">Cost calculator</NavLink>
              </div>
            </div>
          </div>
          <NavLink to="/pricing" className="site-nav__link">Pricing</NavLink>
          <NavLink to="/about" className="site-nav__link">About</NavLink>
        </div>

        <div className="site-nav__cta">
          <Button to="/contact" size="sm">Start a project</Button>
        </div>

        <button
          className="site-nav__toggle"
          onClick={() => setMenuOpenOn(isMenuOpen ? null : pathname)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <PiX /> : <PiList />}
        </button>
      </div>

      <div className="site-nav__mobile" aria-hidden={!isMenuOpen}>
        <p className="site-nav__group">What we build</p>
        <NavLink to="/sites">Websites</NavLink>
        <NavLink to="/platforms">Platforms</NavLink>
        <NavLink to="/systems">Business systems</NavLink>
        <p className="site-nav__group">Business systems</p>
        {Object.values(solutions).map((solution) => (
          <NavLink key={solution.slug} to={`/solutions/${solution.slug}`}>{solution.label}</NavLink>
        ))}
        <NavLink to="/how-it-works">How it works</NavLink>
        <NavLink to="/demo">Live demo</NavLink>
        <p className="site-nav__group">Company</p>
        <NavLink to="/pricing">Pricing</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/insights">Insights</NavLink>
        <Button to="/contact" size="lg">Start a project</Button>
      </div>
    </nav>
  );
};

export default SiteNav;
