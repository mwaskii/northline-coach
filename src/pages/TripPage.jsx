import React from "react";
import { ArrowRight, Bus, Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import SeatMap from "../components/SeatMap.jsx";

export default function TripPage({ trip, selectedSeats, onToggleSeat, onBack, onContinue, isLoggedIn }) {
  if (!trip) return null;
  return (
    <section className="nl-trip-view">
      <button className="nl-back" onClick={onBack}><ChevronLeft size={15} /> Back to results</button>
      <div className="nl-trip-layout">
        <div className="nl-trip-info">
          <h2>{trip.from} <ArrowRight size={16} /> {trip.to}</h2>
          <p className="nl-trip-sub"><Calendar size={13} /> {trip.date} &nbsp; <Clock size={13} /> {trip.time} &nbsp; <Bus size={13} /> {trip.bus}</p>
          <SeatMap
            totalSeats={trip.totalSeats}
            bookedSeats={trip.bookedSeats}
            selected={selectedSeats}
            onToggle={onToggleSeat}
            maxSelectable={6}
          />
        </div>
        <aside className="nl-trip-summary">
          <h3>Your selection</h3>
          {selectedSeats.length === 0 ? (
            <p className="nl-empty-sub">Tap seats on the map to add them here.</p>
          ) : (
            <ul className="nl-seatlist">
              {selectedSeats.map((s) => <li key={s}>Seat {s} <span>KES {trip.price.toLocaleString()}</span></li>)}
            </ul>
          )}
          <div className="nl-summary-total">
            <span>Total</span>
            <strong>KES {(selectedSeats.length * trip.price).toLocaleString()}</strong>
          </div>
          <button className="nl-solidbtn nl-solidbtn--wide" onClick={onContinue} disabled={selectedSeats.length === 0}>
            {isLoggedIn ? "Continue to payment" : "Sign in to continue"} <ChevronRight size={15} />
          </button>
        </aside>
      </div>
    </section>
  );
}
