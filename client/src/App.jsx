import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { getCars } from './api';
import useCurrentLocation from './hooks/useCurrentLocation';
import useQuote from './hooks/useQuote';
import { GoogleMapsProvider } from './components/GoogleMapsProvider';
import HeroSection from './components/HeroSection';
import TrustBand from './components/TrustBand';
import BookingForm from './components/BookingForm';
import FarePanel from './components/FarePanel';
import ServicesSection from './components/ServicesSection';
import FaqSection from './components/FaqSection';
import FooterSection from './components/FooterSection';
import OverlayAlert from './components/OverlayAlert';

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

function AppContent() {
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
    <main>
      <HeroSection onCallNotice={setCallNotice} phoneNumber={phoneNumber} />
      <TrustBand />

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

      <ServicesSection />
      <FaqSection onCallNotice={setCallNotice} phoneNumber={phoneNumber} />
      <FooterSection />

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

export default function App() {
  return (
    <GoogleMapsProvider>
      <AppContent />
    </GoogleMapsProvider>
  );
}
