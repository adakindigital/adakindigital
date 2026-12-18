import React from 'react';
import { PiWhatsappLogo } from 'react-icons/pi';
import { founders } from '../content/site';
import { whatsappLink } from '../lib/whatsapp';
import './Founders.css';

const img = (path) => `${import.meta.env.BASE_URL}${path}`;

// Real people, named, with a direct line. Small firms win on being reachable.
const Founders = ({ page = 'home', title = 'Who you will talk to', intro = 'Two founders. You deal with one of us from the first message to launch day.', compact = false }) => (
  <section className={`founders ${compact ? 'founders--compact' : ''}`}>
    <div className={compact ? '' : 'container'}>
      <h2 className="reveal">{title}</h2>
      <p className="founders__intro reveal">{intro}</p>
      <ul className="founders__list">
        {founders.map((person, index) => (
          <li key={person.name} className="founders__card reveal" style={{ '--index': index }}>
            {person.photo
              ? <img className="founders__photo" src={img(person.photo)} alt={person.name} width="96" height="96" loading="lazy" />
              : <span className="founders__photo founders__photo--initials" aria-hidden="true">{person.initials}</span>}
            <div>
              <h3>{person.name}</h3>
              <p className="founders__role">{person.role}</p>
              <p className="founders__line">{person.line}</p>
            </div>
          </li>
        ))}
      </ul>
      <a className="founders__chat" href={whatsappLink(page)} target="_blank" rel="noreferrer">
        <PiWhatsappLogo aria-hidden="true" /> WhatsApp us
      </a>
    </div>
  </section>
);

export default Founders;
