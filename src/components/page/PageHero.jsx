import React from 'react';
import Mascot from '../Mascot';
import './page.css';

const PageHero = ({ label, title, intro, mascot, children }) => (
  <header className={`page-hero ${mascot ? 'page-hero--mascot' : ''}`}>
    <div className="container page-hero__inner">
      <div className="page-hero__copy">
        {label && <p className="section-label">{label}</p>}
        <h1>{title}</h1>
        {intro && <p className="page-hero__intro">{intro}</p>}
        {children && <div className="page-hero__actions">{children}</div>}
      </div>
      {mascot && (
        <div className="page-hero__mascot">
          <Mascot pose={mascot} priority className="mascot--bob" />
        </div>
      )}
    </div>
  </header>
);

export default PageHero;
