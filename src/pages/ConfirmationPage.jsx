import React from "react";
import { ArrowRight, Ticket } from "lucide-react";
import { TicketPunch, Barcode } from "../components/TicketBits.jsx";

export default function ConfirmationPage({ booking, onViewBookings, onBookAnother }) {
  if (!booking) return null;
  return (
    <section className="nl-confirm-view">
      <div className="nl-ticket">
        <div className="nl-ticket-top">
          <div>
            <p className="nl-eyebrow">Booking confirmed</p>
            <h2>{booking.from} <ArrowRight size={16} /> {booking.to}</h2>
          </div>
          <Ticket size={26} />
        </div>
        <div className="nl-ticket-grid">
          <div><span>Passenger</span><strong>{booking.passengerName}</strong></div>
          <div><span>Date</span><strong>{booking.date}</strong></div>
          <div><span>Departs</span><strong>{booking.time}</strong></div>
          <div><span>Coach</span><strong>{booking.bus}</strong></div>
          <div><span>Seats</span><strong>{booking.seats.join(", ")}</strong></div>
          <div><span>Paid with</span><strong>•••• {booking.cardLast4}</strong></div>
        </div>
        <TicketPunch />
        <div className="nl-ticket-bottom">
          <div>
            <span>Booking code</span>
            <strong className="nl-code">{booking.id}</strong>
          </div>
          <div className="nl-ticket-total">
            <span>Total paid</span>
            <strong>KES {booking.total.toLocaleString()}</strong>
          </div>
        </div>
        <Barcode seed={booking.id} />
      </div>
      <div className="nl-confirm-actions">
        <button className="nl-ghostbtn" onClick={onViewBookings}>View my tickets</button>
        <button className="nl-solidbtn" onClick={onBookAnother}>Book another trip</button>
      </div>
    </section>
  );
}
