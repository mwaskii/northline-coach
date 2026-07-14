import React from "react";

export default function MyBookingsPage({ bookings, onCancel }) {
  return (
    <section className="nl-mybookings-view">
      <h2>My tickets</h2>
      {bookings.length === 0 ? (
        <div className="nl-empty"><p>No bookings yet — your tickets will show up here.</p></div>
      ) : (
        <div className="nl-bookinglist">
          {bookings.map((b) => (
            <article key={b.id} className={`nl-bookingrow ${b.status === "cancelled" ? "is-cancelled" : ""}`}>
              <div>
                <strong>{b.from} → {b.to}</strong>
                <span>{b.date} · {b.time} · Seats {b.seats.join(", ")}</span>
              </div>
              <div className="nl-bookingrow-right">
                <span className={`nl-pill ${b.status === "cancelled" ? "nl-pill--muted" : "nl-pill--ok"}`}>{b.status}</span>
                <strong>KES {b.total.toLocaleString()}</strong>
                {b.status === "confirmed" && (
                  <button className="nl-ghostbtn nl-ghostbtn--danger" onClick={() => onCancel(b)}>Cancel</button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
