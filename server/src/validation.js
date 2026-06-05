import { z } from 'zod';

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const timePattern = /^\d{2}:\d{2}$/;

export const quoteSchema = z.object({
  pickup: z.string().trim().min(2).max(120),
  dropoff: z.string().trim().min(2).max(120),
  date: z.string().regex(datePattern),
  time: z.string().regex(timePattern),
  tripType: z.enum(['one-way', 'round-trip']).default('one-way'),
  carId: z.string().trim().min(2),
  distanceKm: z.number().positive().optional()
});

export const bookingSchema = z.object({
  trip: quoteSchema.omit({ carId: true }),
  carId: z.string().trim().min(2),
  quoteId: z.string().trim().optional(),
  customer: z.object({
    name: z.string().trim().min(2).max(80),
    phone: z.string().trim().min(8).max(18),
    email: z.string().trim().email().optional().or(z.literal('')),
    notes: z.string().trim().max(500).optional()
  })
});

export function validate(schema, payload) {
  const result = schema.safeParse(payload);

  if (!result.success) {
    const error = new Error(result.error.issues[0]?.message || 'Invalid request data.');
    error.statusCode = 400;
    throw error;
  }

  return result.data;
}
