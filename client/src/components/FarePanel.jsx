import React from 'react';
import {
  CheckCircle2,
  IndianRupee,
  Loader2
} from 'lucide-react';

export default function FarePanel({
  quote,
  selectedCar,
  customer,
  setCustomer,
  onBooking,
  submitting,
  message,
  error
}) {
  return (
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
          <form className="customer-form" onSubmit={(e) => { e.preventDefault(); onBooking(); }}>
            <input
              value={customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              placeholder="Full name"
              required
            />
            <input
              value={customer.phone}
              onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
              placeholder="Mobile number"
              required
            />
            <input
              type="email"
              value={customer.email}
              onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
              placeholder="Email address"
            />
            <textarea
              value={customer.notes}
              onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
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
  );
}
