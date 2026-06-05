import { useState } from 'react';
import { getQuote, createBooking } from '../api';

export default function useQuote() {
  const [quote, setQuote] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function requestQuote(trip, carId) {
    setLoadingQuote(true);
    setError('');
    setMessage('');

    try {
      const data = await getQuote({ ...trip, carId });
      setQuote(data.quote);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingQuote(false);
    }
  }

  async function makeBooking(payload) {
    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      const data = await createBooking(payload);
      setMessage(`Booking request received. Reference: ${data.booking.reference}`);
      return data;
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return {
    quote,
    loadingQuote,
    submitting,
    message,
    error,
    requestQuote,
    makeBooking,
    setQuote,
    setMessage,
    setError
  };
}
