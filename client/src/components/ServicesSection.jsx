import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const services = [
  ['Airport transfers', 'On-time pickups with live confirmation support.'],
  ['Corporate rides', 'Clean cabs for meetings, guests, and daily office travel.'],
  ['Outstation trips', 'Comfortable long-distance rides with transparent estimates.']
];

export default function ServicesSection() {
  return (
    <section className="services">
      {services.map(([title, text]) => (
        <article key={title}>
          <CheckCircle2 />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </section>
  );
}
