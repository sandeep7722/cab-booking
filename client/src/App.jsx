import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Car,
  CheckCircle2,
  Clock,
  Headphones,
  IndianRupee,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users
} from 'lucide-react';
import { createBooking, getCars, getQuote } from './api';

const initialTrip = {
  pickup: 'Delhi',
  dropoff: 'Gurugram',
  date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  time: '10:00',
  tripType: 'one-way'
};

const initialCustomer = {
  name: '',
  phone: '',
  email: '',
  notes: ''
};

const phoneNumber = import.meta.env.VITE_COMPANY_PHONE || '7458836059';

function isProbablyPhoneDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const coarsePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  return /Mobi|Android|iPhone|iPad|iPod/i.test(ua) || coarsePointer;
}

function App() {
  const [cars, setCars] = useState([]);
  const [trip, setTrip] = useState(initialTrip);
  const [customer, setCustomer] = useState(initialCustomer);
  const [selectedCarId, setSelectedCarId] = useState('');
  const [quote, setQuote] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [callNotice, setCallNotice] = useState('');

  useEffect(() => {
    getCars()
      .then((data) => {
        const availableCars = Array.isArray(data.cars) ? data.cars : [];
        setCars(availableCars);
        setSelectedCarId(availableCars[0]?.id || '');
      })
      .catch((err) => setError(err.message));
  }, []);

  const selectedCar = useMemo(
    () => (Array.isArray(cars) ? cars.find((carItem) => carItem.id === selectedCarId) : null),
    [cars, selectedCarId]
  );

  async function handleQuote(event) {
    event.preventDefault();
    setLoadingQuote(true);
    setError('');
    setMessage('');

    try {
      const data = await getQuote({ ...trip, carId: selectedCarId });
      setQuote(data.quote);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingQuote(false);
    }
  }

  async function handleBooking(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      const data = await createBooking({
        trip,
        customer,
        carId: selectedCarId,
        quoteId: quote?.id
      });
      setMessage(`Booking request received. Reference: ${data.booking.reference}`);
      setCustomer(initialCustomer);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <section className="hero">
        <nav className="topbar" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="SwiftRide home">
            <Car size={26} />
            <span>SwiftRide</span>
          </a>
          <div className="nav-actions">
            <a href="#booking">Self Booking</a>
            <a
              className="call-link"
              href={`tel:${phoneNumber}`}
              onClick={(e) => {
                if (!isProbablyPhoneDevice()) {
                  e.preventDefault();
                  setCallNotice(`Call direction: Please call ${phoneNumber} manually (dial pad may not open on this device).`);
                } else {
                  setCallNotice('');
                }
              }}
            >
              <Phone size={18} />
              Book by Call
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
              Call us or search online. Pick your car, see the price, and book instantly. Simple as that.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#booking">
                Search Ride
                <ArrowRight size={18} />
              </a>
              <a
                className="secondary-button"
                href={`tel:${phoneNumber}`}
                onClick={(e) => {
                  if (!isProbablyPhoneDevice()) {
                    e.preventDefault();
                    setCallNotice(`Call direction: Please call ${phoneNumber} manually.`);
                  } else {
                    setCallNotice('');
                  }
                }}
              >
                <Phone size={18} />
                {phoneNumber}
              </a>
            </div>

            {callNotice && (
              <div className="alert-overlay" role="alert" aria-live="assertive">
                <div className="alert-box">
                  <div className="alert-title">Phone dialing not supported</div>
                  <div className="alert-message">{callNotice}</div>
                  <button
                    type="button"
                    className="alert-ok"
                    onClick={() => {
                      setCallNotice('');
                    }}
                  >
                    OK
                  </button>
                </div>
              </div>
            )}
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

      <section className="trust-band" aria-label="Why book with us">
        <div>
          <ShieldCheck />
          Verified drivers
        </div>
        <div>
          <IndianRupee />
          Transparent pricing
        </div>
        <div>
          <Headphones />
          Real support team
        </div>
      </section>

      <section className="booking-section" id="booking">
        <div className="section-heading">
          <p className="eyebrow">Plan your ride</p>
          <h2>Search, choose a cab, and book</h2>
        </div>

        <div className="booking-grid">
          <form className="booking-form" onSubmit={handleQuote}>
            <div className="field-row">
              <label>
                Pickup
                <span>
                  <MapPin size={17} />
                  <input
                    value={trip.pickup}
                    onChange={(event) => setTrip({ ...trip, pickup: event.target.value })}
                    placeholder="Enter pickup city or address"
                    required
                  />
                </span>
              </label>
              <label>
                Drop
                <span>
                  <MapPin size={17} />
                  <input
                    value={trip.dropoff}
                    onChange={(event) => setTrip({ ...trip, dropoff: event.target.value })}
                    placeholder="Enter drop city or address"
                    required
                  />
                </span>
              </label>
            </div>

            <div className="field-row compact">
              <label>
                Date
                <span>
                  <CalendarClock size={17} />
                  <input
                    type="date"
                    value={trip.date}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(event) => setTrip({ ...trip, date: event.target.value })}
                    required
                  />
                </span>
              </label>
              <label>
                Time
                <span>
                  <Clock size={17} />
                  <input
                    type="time"
                    value={trip.time}
                    onChange={(event) => setTrip({ ...trip, time: event.target.value })}
                    required
                  />
                </span>
              </label>
              <label>
                Trip
                <select
                  value={trip.tripType}
                  onChange={(event) => setTrip({ ...trip, tripType: event.target.value })}
                >
                  <option value="one-way">One-way</option>
                  <option value="round-trip">Round trip</option>
                </select>
              </label>
            </div>

            <div className="car-list" aria-label="Available cabs">
              {cars.map((carOption) => (
                <button
                  className={selectedCarId === carOption.id ? 'car-card active' : 'car-card'}
                  key={carOption.id}
                  type="button"
                  onClick={() => {
                    setSelectedCarId(carOption.id);
                    setQuote(null);
                  }}
                >
                  <span className="car-icon">{carOption.icon}</span>
                  <strong>{carOption.name}</strong>
                  <small>
                    <Users size={14} />
                    {carOption.seats} seats
                  </small>
                  <em>from Rs {carOption.baseFare}</em>
                </button>
              ))}
            </div>

            <button className="primary-button full" disabled={loadingQuote || !selectedCarId}>
              {loadingQuote ? <Loader2 className="spin" size={18} /> : <IndianRupee size={18} />}
              See Price
            </button>
          </form>

          <aside className="fare-panel" aria-live="polite">
            <div className="fare-header">
              <div>
                <p className="eyebrow">Selected cab</p>
                <h3>{selectedCar?.name || 'Choose a cab'}</h3>
              </div>
              <span>{selectedCar?.icon || '🚘'}</span>
            </div>

            {quote ? (
              <>
                <div className="price">
                  <small>Estimated fare</small>
                  <strong>Rs {quote.totalFare}</strong>
                  <p>{quote.distanceKm} km route estimate</p>
                </div>
                <dl className="fare-breakdown">
                  <div>
                    <dt>Base fare</dt>
                    <dd>Rs {quote.breakdown.baseFare}</dd>
                  </div>
                  <div>
                    <dt>Distance charge</dt>
                    <dd>Rs {quote.breakdown.distanceCharge}</dd>
                  </div>
                  <div>
                    <dt>Taxes & fees</dt>
                    <dd>Rs {quote.breakdown.serviceFee}</dd>
                  </div>
                </dl>
                <form className="customer-form" onSubmit={handleBooking}>
                  <input
                    value={customer.name}
                    onChange={(event) => setCustomer({ ...customer, name: event.target.value })}
                    placeholder="Full name"
                    required
                  />
                  <input
                    value={customer.phone}
                    onChange={(event) => setCustomer({ ...customer, phone: event.target.value })}
                    placeholder="Mobile number"
                    required
                  />
                  <input
                    type="email"
                    value={customer.email}
                    onChange={(event) => setCustomer({ ...customer, email: event.target.value })}
                    placeholder="Email address"
                  />
                  <textarea
                    value={customer.notes}
                    onChange={(event) => setCustomer({ ...customer, notes: event.target.value })}
                    placeholder="Special request"
                    rows="3"
                  />
                  <button className="primary-button full" disabled={submitting}>
                    {submitting ? <Loader2 className="spin" size={18} /> : <CheckCircle2 size={18} />}
                    Book Ride
                  </button>
                </form>
              </>
            ) : (
              <div className="empty-state">
                <IndianRupee size={36} />
                <p>Enter your route and select a cab to see the fare estimate.</p>
              </div>
            )}

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}
          </aside>
        </div>
      </section>

      <section className="services">
        {[
          ['Airport transfers', 'On-time pickups with live confirmation support.'],
          ['Corporate rides', 'Clean cabs for meetings, guests, and daily office travel.'],
          ['Outstation trips', 'Comfortable long-distance rides with transparent estimates.']
        ].map(([title, text]) => (
          <article key={title}>
            <CheckCircle2 />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="faq-section" id="faq" aria-label="FAQs">
        <div className="faq-wrap">
          <h2 className="faq-title">FAQs</h2>
          <p className="faq-subtitle">
            Find answers to common questions about booking, payment, and our service.
          </p>

          <div className="faq-accordion" role="list">
            <details className="faq-item" open>
              <summary className="faq-summary">
                <div className="faq-question">How do I book?</div>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p>
                  Call us or use our online search. Enter your pickup and drop-off locations,
                  select your car, and confirm the price. Booking takes minutes.
                </p>
              </div>
            </details>

            <details className="faq-item">
              <summary className="faq-summary">
                <div className="faq-question">What payment methods do you accept?</div>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p>
                  We accept all major credit cards, debit cards, and digital wallets. Payment is
                  processed securely when you complete your booking.
                </p>
              </div>
            </details>

            <details className="faq-item">
              <summary className="faq-summary">
                <div className="faq-question">Can I cancel my booking?</div>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p>
                  Yes. Cancellations made before your pickup time are fully refundable. Check
                  your booking details for the exact cancellation window.
                </p>
              </div>
            </details>

            <details className="faq-item">
              <summary className="faq-summary">
                <div className="faq-question">What if I need to change my ride?</div>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p>
                  Contact us before your scheduled pickup. We'll help you modify your destination,
                  time, or car selection if available.
                </p>
              </div>
            </details>

            <details className="faq-item">
              <summary className="faq-summary">
                <div className="faq-question">Is my personal information safe?</div>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <div className="faq-body">
                <p>
                  We use industry-standard encryption to protect your data. Your privacy is
                  important to us and we never share your information.
                </p>
              </div>
            </details>
          </div>

          <div className="faq-footer">
            <div className="faq-footer-copy">
              <h3 className="faq-footer-title">Still have questions?</h3>
              <p className="faq-footer-text">Reach out to our support team anytime.</p>
            </div>

            <a
              className="faq-contact-btn primary-button"
              href={`tel:${phoneNumber}`}
              onClick={(e) => {
                if (!isProbablyPhoneDevice()) {
                  e.preventDefault();
                  setCallNotice(`Call direction: Please call ${phoneNumber} manually.`);
                } else {
                  setCallNotice('');
                }
              }}
            >
              Contact us
            </a>
          </div>
        </div>
      </section>

      <footer className="footer-section" aria-label="Footer">
        <div className="footer-wrap">
          <div className="footer-card">
            <div className="footer-col footer-col-logo">
              <div className="footer-logo-title">Logo</div>
              <div className="footer-desc">
                Get the latest news and updates about our booking service.
              </div>

              <div className="footer-email">
                <label className="footer-email-label" htmlFor="footer-email">
                  Email
                </label>
                <div className="footer-subscribe-row">
                  <input
                    id="footer-email"
                    type="email"
                    placeholder="Email"
                    className="footer-email-input"
                  />
                  <button type="button" className="footer-subscribe-btn">
                    Subscribe
                  </button>
                </div>
                <div className="footer-privacy">
                  We respect your privacy and only send relevant updates.
                </div>
              </div>
            </div>

            <div className="footer-col">
              <div className="footer-heading">Service</div>
              <a href="#booking" className="footer-link">
                Book a car
              </a>
              <a href="#booking" className="footer-link">
                Browse cars
              </a>
              <a href="#booking" className="footer-link">
                Car details
              </a>
              <a href="#booking" className="footer-link">
                Contact us
              </a>
              <a href="#footer" className="footer-link">
                Company
              </a>
            </div>

            <div className="footer-col">
              <div className="footer-heading">About us</div>
              <a href="#footer" className="footer-link">
                Our story
              </a>
              <a href="#footer" className="footer-link">
                Careers
              </a>
              <a href="#footer" className="footer-link">
                Press
              </a>
              <a href="#footer" className="footer-link">
                Blog
              </a>
              <a href="#footer" className="footer-link">
                Follow us
              </a>
            </div>

            <div className="footer-col">
              <div className="footer-heading">Facebook</div>
              <a href="#footer" className="footer-link">
                Facebook
              </a>
              <a href="#footer" className="footer-link">
                Instagram
              </a>
              <a href="#footer" className="footer-link">
                X
              </a>
              <a href="#footer" className="footer-link">
                LinkedIn
              </a>
              <a href="#footer" className="footer-link">
                YouTube
              </a>
              <div className="footer-copyright">© 2025 RideBooking Portal. All rights reserved.</div>
            </div>
          </div>

          <div className="footer-bottom">
            <a href="#footer" className="footer-bottom-link">
              Privacy policy
            </a>

            <div className="footer-bottom-right">
              <a href="#footer" className="footer-bottom-link">
                Terms of service
              </a>
              <a href="#footer" className="footer-bottom-link">
                Cookie settings
              </a>
              <a href="#footer" className="footer-bottom-link">
                Cookies Settings
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
