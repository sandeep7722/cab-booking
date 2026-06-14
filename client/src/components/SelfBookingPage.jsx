import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { ArrowLeft, Car, Phone, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCars } from '../api';
import useCurrentLocation from '../hooks/useCurrentLocation';
import useQuote from '../hooks/useQuote';
import BookingForm from './BookingForm';
import FarePanel from './FarePanel';
import OverlayAlert from './OverlayAlert';

const phoneNumber = import.meta.env.VITE_COMPANY_PHONE || '7458836059';

const initialTrip = {
  pickup: 'Delhi',
  dropoff: 'Gurugram',
  date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  time: '10:00',
  tripType: 'one-way',
  pickupCoords: '',
  dropoffCoords: '',
  distanceKm: 0
};

const initialCustomer = { name: '', phone: '', email: '', notes: '' };

export default function SelfBookingPage() {
  const [cars, setCars] = useState([]);
  const [trip, setTrip] = useState(initialTrip);
  const [customer, setCustomer] = useState(initialCustomer);
  const [selectedCarId, setSelectedCarId] = useState('');
  const [callNotice, setCallNotice] = useState('');

  const location = useCurrentLocation();
  const qh = useQuote();

  useEffect(() => {
    getCars()
      .then((data) => {
        const list = Array.isArray(data.cars) ? data.cars : [];
        setCars(list);
        setSelectedCarId(list[0]?.id || '');
      })
      .catch((err) => qh.setError(err.message));
  }, []);

  const selectedCar = useMemo(
    () => (Array.isArray(cars) ? cars.find((c) => c.id === selectedCarId) : null),
    [cars, selectedCarId]
  );

  const handleLocationReady = useCallback(
    (pickupCoords) => {
      setTrip((prev) => ({
        ...prev,
        pickup: pickupCoords,
        pickupCoords: pickupCoords
      }));
    },
    []
  );

  function handleQuote(tripData, carId) {
    qh.requestQuote(tripData, carId);
  }

  function handleBooking() {
    qh.makeBooking({
      trip,
      customer,
      carId: selectedCarId,
      quoteId: qh.quote?.id
    }).then((data) => {
      if (data) setCustomer(initialCustomer);
    });
  }

  return (
    <main className="booking-page">
      <div className="booking-page-topbar">
        <Link to="/" className="booking-back-link">
          <ArrowLeft size={20} />
          <Car size={22} />
          <span>SwiftRide</span>
        </Link>
        <a
          className="call-link"
          href={`tel:${phoneNumber}`}
          onClick={(e) => {
            const isMobile = typeof navigator !== 'undefined' &&
              /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
            if (!isMobile) {
              e.preventDefault();
              setCallNotice(`Please call ${phoneNumber} manually (dial pad may not open on this device).`);
            }
          }}
        >
          <Phone size={18} />
          Book by Call
        </a>
      </div>

      <section className="booking-section" id="booking">
        <div className="section-heading">
          <p className="eyebrow">Plan your ride</p>
          <h2>Search, choose a cab, and book</h2>
        </div>
        <div className="booking-grid">
          <BookingForm
            trip={trip}
            setTrip={setTrip}
            cars={cars}
            selectedCarId={selectedCarId}
            setSelectedCarId={setSelectedCarId}
            onQuote={handleQuote}
            loadingQuote={qh.loadingQuote}
            locationBusy={location.busy}
            onRequestLocation={() => location.requestLocation(handleLocationReady)}
          />
          <FarePanel
            quote={qh.quote}
            selectedCar={selectedCar}
            customer={customer}
            setCustomer={setCustomer}
            onBooking={handleBooking}
            submitting={qh.submitting}
            message={qh.message}
            error={qh.error}
          />
        </div>
      </section>

      <OverlayAlert
        title="Phone dialing not supported"
        message={callNotice}
        onClose={() => setCallNotice('')}
      />
      <OverlayAlert
        title="Pickup location not available"
        message={location.notice}
        onClose={() => location.setNotice('')}
      />
    </main>
  );
}
