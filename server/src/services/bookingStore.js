import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { nanoid } from 'nanoid';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../../data');
const bookingFile = path.join(dataDir, 'bookings.json');

async function readBookings() {
  try {
    const content = await readFile(bookingFile, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

export async function saveBooking(payload) {
  const bookings = await readBookings();
  const booking = {
    id: nanoid(16),
    reference: `SR-${new Date().getFullYear()}-${nanoid(6).toUpperCase()}`,
    status: 'pending_confirmation',
    createdAt: new Date().toISOString(),
    ...payload
  };

  bookings.unshift(booking);
  await mkdir(dataDir, { recursive: true });
  await writeFile(bookingFile, JSON.stringify(bookings, null, 2));

  return booking;
}
