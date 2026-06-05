import React, { useCallback, useEffect } from 'react';
import {
  CalendarClock,
  Clock,
  IndianRupee,
  Loader2,
  MapPin,
  Users,
  Navigation
} from 'lucide-react';
import PlacesAutocomplete from './PlacesAutocomplete';
import useDistanceMatrix from '../hooks/useDistanceMatrix';

export default function BookingForm({
  trip,
  setTrip,
  cars,
  selectedCarId,
  setSelectedCarId,
  onQuote,
  loadingQuote,
  locationBusy,
  onRequestLocation
}) {
  const {
    distance,
    duration,
    loading: distanceLoading,
    error: distanceError,
    calculateDistance,
    calculateHaversine
  } = useDistanceMatrix();

  function handleCarSelect(carId) {
    setSelectedCarId(carId);
    onQuote(null);
  }

  // When both coords are available, calculate road distance
  useEffect(() => {
    if (trip.pickupCoords && trip.dropoffCoords) {
      calculateDistance(trip.pickupCoords, trip.dropoffCoords);
    }
  }, [trip.pickupCoords, trip.dropoffCoords, calculateDistance]);

  // Use haversine as fallback or fallback to text-only inputs
  useEffect(() => {
    if (distance !== null && distance !== trip.distanceKm) {
      setTrip((prev) => ({ ...prev, distanceKm: distance }));
    }
  }, [distance, trip.distanceKm, setTrip]);

  // Fallback distance if Google Maps not available but we have coords
  useEffect(() => {
    if (!distanceLoading && distance === null && trip.pickupCoords && trip.dropoffCoords && distanceError) {
      const fallback = calculateHaversine(trip.pickupCoords, trip.dropoffCoords);
      if (fallback !== null) {
        setTrip((prev) => ({ ...prev, distanceKm: fallback }));
      }
    }
  }, [distanceLoading, distance, trip.pickupCoords, trip.dropoffCoords, distanceError, calculateHaversine, setTrip]);

  const handlePickupSelect = useCallback(
    (place) => {
      setTrip((prev) => ({
        ...prev,
        pickup: place.address,
        pickupCoords: place.coordinates
      }));
    },
    [setTrip]
  );

  const handleDropoffSelect = useCallback(
    (place) => {
      setTrip((prev) => ({
        ...prev,
        dropoff: place.address,
        dropoffCoords: place.coordinates
      }));
    },
    [setTrip]
  );

  const handlePickupChange = useCallback(
    (val) => {
      setTrip((prev) => ({ ...prev, pickup: val }));
    },
    [setTrip]
  );

  const handleDropoffChange = useCallback(
    (val) => {
      setTrip((prev) => ({ ...prev, dropoff: val }));
    },
    [setTrip]
  );

  return (
    <form className="booking-form" onSubmit={(e) => e.preventDefault()}>
      <div className="field-row">
        <label>
          Pickup
          <PlacesAutocomplete
            value={trip.pickup}
            onChange={handlePickupChange}
            onPlaceSelect={handlePickupSelect}
            placeholder="Enter pickup location"
            icon={<MapPin size={17} />}
          />
          <button
            type="button"
            className="use-location-btn"
            disabled={locationBusy}
            onClick={onRequestLocation}
          >
            {locationBusy ? 'Getting location…' : 'Use my location'}
          </button>
        </label>
        <label>
          Drop
          <PlacesAutocomplete
            value={trip.dropoff}
            onChange={handleDropoffChange}
            onPlaceSelect={handleDropoffSelect}
            placeholder="Enter drop location"
            icon={<MapPin size={17} />}
          />
        </label>
      </div>

      {/* Distance indicator */}
      {(distance || distanceLoading || trip.pickupCoords || trip.dropoffCoords) && (
        <div className="distance-indicator">
          {distanceLoading ? (
            <span className="distance-loading">
              <Loader2 className="spin" size={14} />
              Calculating distance…
            </span>
          ) : distanceError ? (
            <span className="distance-error">{distanceError}</span>
          ) : distance ? (
            <span className="distance-info">
              <Navigation size={14} />
              Distance: <strong>{distance} km</strong>
              {duration && <small> · ~{duration}</small>}
            </span>
          ) : null}
        </div>
      )}

      <div className="field-row compact">
        <label>
          Date
          <span>
            <CalendarClock size={17} />
            <input
              type="date"
              value={trip.date}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(e) => setTrip({ ...trip, date: e.target.value })}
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
              onChange={(e) => setTrip({ ...trip, time: e.target.value })}
              required
            />
          </span>
        </label>
        <label>
          Trip
          <select
            value={trip.tripType}
            onChange={(e) => setTrip({ ...trip, tripType: e.target.value })}
          >
            <option value="one-way">One-way</option>
            <option value="round-trip">Round trip</option>
          </select>
        </label>
      </div>

      <div className="car-list" aria-label="Available cabs">
        {cars.map((car) => (
          <button
            className={selectedCarId === car.id ? 'car-card active' : 'car-card'}
            key={car.id}
            type="button"
            onClick={() => handleCarSelect(car.id)}
          >
            <span className="car-icon">{car.icon}</span>
            <strong>{car.name}</strong>
            <small>
              <Users size={14} />
              {car.seats} seats
            </small>
            <em>from Rs {car.baseFare}</em>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="primary-button full"
        disabled={loadingQuote || !selectedCarId}
        onClick={() => onQuote(trip, selectedCarId)}
      >
        {loadingQuote ? <Loader2 className="spin" size={18} /> : <IndianRupee size={18} />}
        See Price
      </button>
    </form>
  );
}
