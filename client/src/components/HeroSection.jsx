import React from 'react';
import { BadgeCheck, Car, Clock, Phone, Sparkles, Star } from 'lucide-react';

const phoneNumber = import.meta.env.VITE_COMPANY_PHONE || '7458836059';

export default function HeroSection({ onCallNotice }) {
  function handleCall(e) {
    const isMobile = typeof navigator !== 'undefined' &&
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
    if (!isMobile) {
      e.preventDefault();
      onCallNotice(`Please call ${phoneNumber} manually.`);
    }
  }

  return (
    <section className="hero">
      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="SwiftRide home">
          <Car size={26} />
          <span>SwiftRide</span>
        </a>
        <div className="nav-actions">
          <a className="call-link" href={`tel:${phoneNumber}`} onClick={handleCall}>
            <Phone size={18} />
            Book by Call — {phoneNumber}
          </a>
        </div>
      </nav>

      <div className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} />
            City, airport, and outstation rides
          </p>
          <h2>Book your ride in minutes, not hours</h2>
          <p>
            Browse our fleet, pick your car, and call us to book. Simple as that.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href={`tel:${phoneNumber}`} onClick={handleCall}>
              <Phone size={18} />
              {phoneNumber}
            </a>
          </div>
        </div>

        <div className="quick-panel" aria-label="Service highlights">
          <div>
            <span>4.9</span>
            <Star size={18} fill="currentColor" />
            <p>customer rating</p>
          </div>
          <div>
            <span>24/7</span>
            <Clock size={18} />
            <p>call support</p>
          </div>
          <div>
            <span>15m</span>
            <BadgeCheck size={18} />
            <p>fast confirmation</p>
          </div>
        </div>
      </div>
    </section>
  );
}
