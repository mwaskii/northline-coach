# Northline Coach

A bus booking demo built with React + Vite: sign up / sign in, search trips,
pick seats on a visual seat map, pay with a simulated card form, get a
ticket-style confirmation, and manage everything from an admin console.

## Pages

| Page | File |
|---|---|
| Sign in / sign up | `src/pages/AuthPage.jsx` |
| Search trips | `src/pages/SearchPage.jsx` |
| Trip details & seat selection | `src/pages/TripPage.jsx` |
| Checkout (mock payment) | `src/pages/CheckoutPage.jsx` |
| Booking confirmation | `src/pages/ConfirmationPage.jsx` |
| My tickets | `src/pages/MyBookingsPage.jsx` |
| Admin console | `src/pages/AdminPage.jsx` |

Shared pieces live in `src/components` (seat map, ticket bits), `src/data`
(seed data/constants), and `src/lib/storage.js` (the data layer).

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Demo login

- **Admin:** username `admin`, password `admin123`
- Or create your own account from the sign-up page.

## About the data layer

`src/lib/storage.js` is a small async key-value store backed by the
browser's `localStorage`. That means:

- Everything (users, trips, bookings) is real and persists between visits.
- It's **client-side only, one browser at a time** — it is not a shared,
  multi-user backend. Two different visitors won't see each other's
  bookings.
- Payments are fully simulated — no real card data is transmitted or
  stored anywhere.

To turn this into a real production app, swap `src/lib/storage.js` for
calls to a real backend (e.g. Node/Express + Postgres, or a service like
Supabase/Firebase) and add a real payment processor (Stripe, M-Pesa, etc.)
and password hashing.

## Build

```bash
npm run build
npm run preview
```
