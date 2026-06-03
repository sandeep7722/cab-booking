import { Router } from 'express';
import { cars } from './data/cars.js';
import { calculateQuote } from './services/fareService.js';
import { saveBooking } from './services/bookingStore.js';
import { bookingSchema, quoteSchema, validate } from './validation.js';

export const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true });
});

router.get('/cars', (_req, res) => {
  res.json({ cars });
});

router.post('/quote', (req, res, next) => {
  try {
    const payload = validate(quoteSchema, req.body);
    const quote = calculateQuote(payload);
    res.json({ quote });
  } catch (error) {
    next(error);
  }
});

router.post('/bookings', async (req, res, next) => {
  try {
    const payload = validate(bookingSchema, req.body);
    const quote = calculateQuote({ ...payload.trip, carId: payload.carId });
    const booking = await saveBooking({
      ...payload,
      quote
    });

    res.status(201).json({
      booking: {
        id: booking.id,
        reference: booking.reference,
        status: booking.status,
        quote: booking.quote
      }
    });
  } catch (error) {
    next(error);
  }
});
