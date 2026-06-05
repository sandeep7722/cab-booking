import { useState, useCallback } from 'react';

function buildLocationSteps() {
  return [
    'Allow location permission for this site.',
    'Make sure GPS/Wi‑Fi location is ON.',
    'If you’re on desktop: allow Location in the browser address bar settings, then reload.',
    'If local testing still fails: try from a phone browser on your Wi‑Fi (mobile browsers may allow geolocation more often).'
  ].join(' ');
}

async function getApproxLocationFromIp() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    if (!res.ok) return null;

    const data = await res.json();
    const lat = typeof data?.latitude === 'number' ? data.latitude : Number(data?.latitude);
    const lon = typeof data?.longitude === 'number' ? data.longitude : Number(data?.longitude);

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    return [lat, lon];
  } catch {
    return null;
  }
}

export default function useCurrentLocation() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  const requestLocation = useCallback((onCoords) => {
    if (busy) return;

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setNotice(buildLocationSteps());
      return;
    }

    setBusy(true);
    setNotice('Requesting your location…');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const coords = `${lat.toFixed(5)},${lon.toFixed(5)}`;
        onCoords(coords);
        setNotice('');
        setBusy(false);
      },
      () => {
        (async () => {
          const approx = await getApproxLocationFromIp();
          if (approx) {
            const [lat, lon] = approx;
            const coords = `${lat.toFixed(5)},${lon.toFixed(5)}`;
            onCoords(coords);
            setNotice('');
            setBusy(false);
            return;
          }
          setNotice(buildLocationSteps());
          setBusy(false);
        })();
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  }, [busy]);

  return { busy, notice, requestLocation, setNotice };
}
