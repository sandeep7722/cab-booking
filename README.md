# Cab Booking Platform

A full-stack cab booking website where customers can call directly or search pickup/drop locations, select a cab, see an estimated fare, and submit a booking request.

## Stack

- React + Vite frontend
- Node.js + Express backend
- File-backed booking storage for local deployment
- Fare estimation API with cab categories, city coordinates, and route fallback logic

## Setup

```bash
npm install
npm run dev
```

Client: `http://localhost:5173`

API: `http://localhost:5000`

## Production

```bash
npm run build
npm start
```

The server serves the built React app from `client/dist` in production.

## Environment

Copy `server/.env.example` to `server/.env` and adjust values:

```bash
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
COMPANY_PHONE=7458836059
NODE_ENV=development
```
