import React from 'react';
import Reveal from './Reveal';
import SectionTitle from './SectionTitle';
import { Award, Mobile, Pin, Shield, WhatsApp } from '../icons';
import { owner, company } from '../data/content';
import '../styles/owner.css';

export default function OwnerSection() {
  const details = [
    [Award, 'Qualification', owner.role],
    [Shield, 'Licence', owner.licence],
    [Pin, 'Location', owner.place],
  ];

  return (
    <section className="section container">
      <SectionTitle center kicker="Leadership" title="Meet The Owner" />
      <Reveal className="owner">
        <div className="owner-id">
          <span className="owner-mono" aria-hidden="true">KV</span>
          <h3>{owner.name}</h3>
          <p>Owner, {owner.firm}</p>
        </div>

        <div className="owner-info">
          <ul>
            {details.map(([Icon, label, value]) => (
              <li key={label}>
                <span className="owner-ic"><Icon size={20} /></span>
                <div>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </div>
              </li>
            ))}
          </ul>
          <div className="owner-actions">
            <a className="btn" href={`tel:${company.tel}`}><Mobile size={18} /> {company.phone}</a>
            <a className="btn wa" href={`https://wa.me/${company.wa}`} target="_blank" rel="noreferrer">
              <WhatsApp size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}