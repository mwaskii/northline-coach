import React from "react";
import { ChevronLeft, CreditCard, ShieldCheck } from "lucide-react";
import { Field } from "../components/TicketBits.jsx";

export default function CheckoutPage({ trip, selectedSeats, payForm, setPayForm, payError, paying, onBack, onPay }) {
  if (!trip) return null;
  const total = selectedSeats.length * trip.price;
  return (
    <section className="nl-checkout-view">
      <button className="nl-back" onClick={onBack}><ChevronLeft size={15} /> Back to seat map</button>
      <div className="nl-trip-layout">
        <form className="nl-paycard" onSubmit={onPay}>
          <h2><CreditCard size={17} /> Payment</h2>
          <p className="nl-simnote"><ShieldCheck size={13} /> Demo payment — no real card is charged.</p>
          {payError && <p className="nl-formerror">{payError}</p>}
          <Field label="Name on card">
            <input value={payForm.name} onChange={(e) => setPayForm((f) => ({ ...f, name: e.target.value }))} placeholder="As it appears on the card" />
          </Field>
          <Field label="Card number">
            <input value={payForm.number} onChange={(e) => setPayForm((f) => ({ ...f, number: e.target.value }))} placeholder="4242 4242 4242 4242" inputMode="numeric" />
          </Field>
          <div className="nl-fieldrow">
            <Field label="Expiry">
              <input value={payForm.exp} onChange={(e) => setPayForm((f) => ({ ...f, exp: e.target.value }))} placeholder="MM/YY" />
            </Field>
            <Field label="CVV">
              <input value={payForm.cvv} onChange={(e) => setPayForm((f) => ({ ...f, cvv: e.target.value }))} placeholder="123" inputMode="numeric" />
            </Field>
          </div>
          <button className="nl-solidbtn nl-solidbtn--wide" type="submit" disabled={paying}>
            {paying ? "Processing payment…" : `Pay KES ${total.toLocaleString()}`}
          </button>
        </form>
        <aside className="nl-trip-summary">
          <h3>Order summary</h3>
          <p className="nl-trip-sub">{trip.from} → {trip.to}<br />{trip.date} at {trip.time}</p>
          <ul className="nl-seatlist">
            {selectedSeats.map((s) => <li key={s}>Seat {s} <span>KES {trip.price.toLocaleString()}</span></li>)}
          </ul>
          <div className="nl-summary-total">
            <span>Total due</span>
            <strong>KES {total.toLocaleString()}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
