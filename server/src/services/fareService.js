import { nanoid } from 'nanoid';
import { cars, cityCoordinates } from '../data/cars.js';

function normalizeLocation(value) {
  return value.trim().toLowerCase();
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function haversineKm(from, to) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(to[0] - from[0]);
  const dLon = toRadians(to[1] - from[1]);
  const lat1 = toRadians(from[0]);
  const lat2 = toRadians(to[0]);

  const a =
    Math.sin(dLat / 2) ** 2 + Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);

  return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
}

function parseLatLon(value) {
  const raw = value.trim();
  // Accept formats like "28.61390,77.20900" (spaces optional)
  const match = raw.match(
    /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/
  );

  if (!match) return null;

  const lat = Number(match[1]);
  const lon = Number(match[2]);

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < -90 || lat > 90) return null;
  if (lon < -180 || lon > 180) return null;

  return [lat, lon];
}

function coordsFromValue(value) {
  const parsed = parseLatLon(value);
  if (parsed) return parsed;

  const key = normalizeLocation(value);
  return cityCoordinates[key] || null;
}

function estimateDistanceKm(pickup, dropoff) {
  const from = coordsFromValue(pickup);
  const to = coordsFromValue(dropoff);

  if (from && to) {
    return Math.max(3, Math.round(haversineKm(from, to) * 1.24));
  }

  // Fallback: keep old behavior when we don't have either coordinates or known city labels.
  const pickupKey = normalizeLocation(pickup);
  const dropoffKey = normalizeLocation(dropoff);
  const characterDistance = Math.abs(pickupKey.length - dropoffKey.length);
  const combinedLength = pickupKey.length + dropoffKey.length;
  return Math.min(120, Math.max(8, Math.round(combinedLength * 1.5 + characterDistance)));
}

export function calculateQuote({ pickup, dropoff, carId, tripType, distanceKm: clientDistanceKm }) {
  const car = cars.find((item) => item.id === carId);

  if (!car) {
    const error = new Error('Selected car is not available.');
    error.statusCode = 404;
    throw error;
  }

  // Use client-provided distance (from Google Maps) if available, otherwise estimate
  const rawDistance = clientDistanceKm && clientDistanceKm > 0
    ? clientDistanceKm
    : estimateDistanceKm(pickup, dropoff);
  const distanceKm = Math.max(rawDistance, car.minimumKm);
  const multiplier = tripType === 'round-trip' ? 1.82 : 1;
  const billableKm = Math.round(distanceKm * multiplier);
  const distanceCharge = billableKm * car.perKm;
  const serviceFee = Math.round((car.baseFare + distanceCharge) * 0.08);
  const totalFare = car.baseFare + distanceCharge + serviceFee;

  return {
    id: nanoid(12),
    car,
    pickup,
    dropoff,
    tripType,
    distanceKm: billableKm,
    totalFare,
    breakdown: {
      baseFare: car.baseFare,
      distanceCharge,
      serviceFee
    }
  };
}
