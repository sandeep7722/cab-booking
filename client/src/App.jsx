import React from 'react';
import { GoogleMapsProvider } from './components/GoogleMapsProvider';
import HomePage from './components/HomePage';

export default function App() {
  return (
    <GoogleMapsProvider>
      <HomePage />
    </GoogleMapsProvider>
  );
}
