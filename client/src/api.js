const API_BASE_URL = import.meta.env.VITE_API_URL || '';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok) {
      return data;
    }

    // Retry only for quote calls (UI “See Price”) when rate limited.
    if (response.status === 429 && path === '/api/quote' && attempt < maxAttempts) {
      const retryAfter = Number(response.headers.get('retry-after'));
      const waitMs = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 600;

      await sleep(waitMs);
      continue;
    }

    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  // Should never reach here, but keep TS/JS happy.
  throw new Error('Something went wrong. Please try again.');
}

export function getCars() {
  return request('/api/cars');
}

export function getQuote(payload) {
  return request('/api/quote', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export function createBooking(payload) {
  return request('/api/bookings', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}
