import React from 'react';
import { PiWhatsappLogo } from 'react-icons/pi';
import { team } from '../content/site';
import { whatsappLink } from '../lib/whatsapp';
import './Team.css';

const img = (path) => `${import.meta.env.BASE_URL}${path}`;

// Shows there are real people behind the site, without naming anyone. Names come after
// first contact. Renders nothing until a team photo is set in content/site.js.
const Team = ({ page = 'home', title = 'Who you will deal with', intro = 'A small team. You deal with the same people from the first message to launch day.' }) => {
  if (!team.photo) return null;
  return (
    <section className="team">
      <div className="container team__inner">
        <div className="team__copy">
          <h2 className="reveal">{title}</h2>
          <p className="team__intro reveal">{intro}</p>
          <a className="team__chat reveal" href={whatsappLink(page)} target="_blank" rel="noreferrer">
            <PiWhatsappLogo aria-hidden="true" /> WhatsApp us
          </a>
        </div>
        <img className="team__photo reveal" src={img(team.photo)} alt={team.alt} loading="lazy" />
      </div>
    </section>
  );
};

export default Team;
