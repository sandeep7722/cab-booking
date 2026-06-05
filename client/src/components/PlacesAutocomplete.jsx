import React, { useRef, useEffect, useState } from 'react';
import { useGoogleMaps } from './GoogleMapsProvider';

export default function PlacesAutocomplete({
  value,
  onChange,
  placeholder,
  icon,
  onPlaceSelect
}) {
  const { isLoaded } = useGoogleMaps();
  const inputRef = useRef(null);
  const [inputValue, setInputValue] = useState(value || '');
  const autocompleteRef = useRef(null);
  const listenerRef = useRef(null);

  // Sync external value changes into the input
  useEffect(() => {
    setInputValue(value || '');
  }, [value]);

  // Initialize autocomplete once the library is loaded
  useEffect(() => {
    if (!isLoaded || !inputRef.current) return;

    // Clean up previous instance
    if (autocompleteRef.current && listenerRef.current) {
      window.google.maps.event.removeListener(listenerRef.current);
    }

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
      types: ['geocode', 'establishment'],
      componentRestrictions: { country: 'in' }
    });

    autocomplete.setFields([
      'address_components',
      'geometry',
      'icon',
      'name',
      'formatted_address',
      'place_id'
    ]);

    const listener = autocomplete.addListener('place_changed', () => {
      const place = autocomplete.getPlace();

      if (!place.geometry || !place.geometry.location) {
        // User typed something that didn't resolve — keep the text value
        return;
      }

      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      const displayName = place.name || place.formatted_address || inputValue;

      // Set both the display name and coordinates
      const coordsStr = `${lat.toFixed(6)},${lng.toFixed(6)}`;
      setInputValue(displayName);

      if (onPlaceSelect) {
        onPlaceSelect({
          address: displayName,
          coordinates: coordsStr,
          lat,
          lng,
          placeId: place.place_id
        });
      }
    });

    autocompleteRef.current = autocomplete;
    listenerRef.current = listener;

    return () => {
      if (listenerRef.current) {
        window.google.maps.event.removeListener(listenerRef.current);
      }
    };
  }, [isLoaded]);

  function handleInputChange(e) {
    const val = e.target.value;
    setInputValue(val);
    // Pass plain text value up too (for when user types manually)
    onChange(val);
  }

  function handleBlur() {
    // If user didn't select from dropdown but typed something, keep it
    onChange(inputValue);
  }

  return (
    <span>
      {icon}
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        required
        autoComplete="off"
      />
    </span>
  );
}
