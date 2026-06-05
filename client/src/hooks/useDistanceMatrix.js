import { useState, useCallback, useRef } from 'react';
import { useGoogleMaps } from '../components/GoogleMapsProvider';

export default function useDistanceMatrix() {
  const { isLoaded } = useGoogleMaps();
  const [distance, setDistance] = useState(null);
  const [duration, setDuration] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const serviceRef = useRef(null);

  const calculateDistance = useCallback(
    (origin, destination) => {
      if (!isLoaded) {
        setError('Google Maps not loaded yet');
        return;
      }

      if (!origin || !destination) {
        setError('Both origin and destination are required');
        return;
      }

      // Parse coordinate strings like "28.613900,77.209000"
      function parseCoords(str) {
        const match = str.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
        if (!match) return null;
        return { lat: Number(match[1]), lng: Number(match[2]) };
      }

      const originLatLng = parseCoords(origin);
      const destLatLng = parseCoords(destination);

      if (!originLatLng || !destLatLng) {
        setError('Invalid coordinates format');
        return;
      }

      setLoading(true);
      setError(null);

      try {
        if (!serviceRef.current) {
          serviceRef.current = new window.google.maps.DistanceMatrixService();
        }

        serviceRef.current.getDistanceMatrix(
          {
            origins: [originLatLng],
            destinations: [destLatLng],
            travelMode: window.google.maps.TravelMode.DRIVING,
            unitSystem: window.google.maps.UnitSystem.METRIC,
            avoidHighways: false,
            avoidTolls: false
          },
          (response, status) => {
            setLoading(false);

            if (status !== 'OK') {
              setError(`Distance Matrix request failed: ${status}`);
              return;
            }

            const result = response.rows[0]?.elements[0];
            if (!result || result.status !== 'OK') {
              setError(
                result?.status === 'ZERO_RESULTS'
                  ? 'No route found between these locations'
                  : `Distance calculation failed: ${result?.status}`
              );
              return;
            }

            // Distance in meters → km
            const distanceKm = Math.round(result.distance.value / 1000);
            setDistance(distanceKm);
            setDuration(result.duration.text);
          }
        );
      } catch (err) {
        setLoading(false);
        setError(err.message);
      }
    },
    [isLoaded]
  );

  // Simple haversine fallback when Google Maps is not available
  const calculateHaversine = useCallback((origin, destination) => {
    function parseCoords(str) {
      const match = str.match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
      if (!match) return null;
      return { lat: Number(match[1]), lng: Number(match[2]) };
    }

    const from = parseCoords(origin);
    const to = parseCoords(destination);
    if (!from || !to) return null;

    const R = 6371;
    const dLat = ((to.lat - from.lat) * Math.PI) / 180;
    const dLon = ((to.lng - from.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((from.lat * Math.PI) / 180) *
        Math.cos((to.lat * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 1.24); // 1.24 road factor
  }, []);

  return {
    distance,
    duration,
    loading,
    error,
    calculateDistance,
    calculateHaversine,
    setDistance,
    setError
  };
}
