import React from "react";
import { ArrowRight, Bus, Calendar, ChevronRight, Clock, Search } from "lucide-react";
import { Field } from "../components/TicketBits.jsx";
import { CITIES } from "../data/seed.js";
import { addMinutesLabel } from "../data/seed.js";

export default function SearchPage({ search, setSearch, results, onOpenTrip }) {
  return (
    <section className="nl-search-view">
      <div className="nl-hero">
        <p className="nl-eyebrow">Depart · Arrive · Repeat</p>
        <h1>Book your seat on the next Northline coach.</h1>
        <p className="nl-sub">Ten routes across the country, real seat maps, and a ticket you can actually trust.</p>
      </div>

      <form className="nl-searchbar" onSubmit={(e) => e.preventDefault()}>
        <Field label="From">
          <select value={search.from} onChange={(e) => setSearch((s) => ({ ...s, from: e.target.value }))}>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <button type="button" className="nl-swap" onClick={() => setSearch((s) => ({ ...s, from: s.to, to: s.from }))} title="Swap">
          <ArrowRight size={16} />
        </button>
        <Field label="To">
          <select value={search.to} onChange={(e) => setSearch((s) => ({ ...s, to: e.target.value }))}>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Date">
          <input type="date" value={search.date} onChange={(e) => setSearch((s) => ({ ...s, date: e.target.value }))} />
        </Field>
      </form>

      <div className="nl-results">
        <div className="nl-results-head">
          <h2><Search size={16} /> {results.length} trip{results.length === 1 ? "" : "s"} · {search.from} → {search.to}</h2>
          <span className="nl-results-date"><Calendar size={14} /> {search.date}</span>
        </div>

        {results.length === 0 && (
          <div className="nl-empty">
            <p>No coaches scheduled on that day for this route yet.</p>
            <p className="nl-empty-sub">Try another date, or swap the cities above.</p>
          </div>
        )}

        <div className="nl-tripcards">
          {results.map((t) => {
            const seatsLeft = t.totalSeats - t.bookedSeats.length;
            return (
              <article className="nl-tripcard" key={t.id}>
                <div className="nl-tripcard-main">
                  <div className="nl-tripcard-route">
                    <div><strong>{t.time}</strong><span>{t.from}</span></div>
                    <div className="nl-dotted"><Clock size={13} /> {t.duration}</div>
                    <div><strong>{addMinutesLabel(t.time, t.duration)}</strong><span>{t.to}</span></div>
                  </div>
                  <div className="nl-tripcard-meta">
                    <span><Bus size={13} /> {t.bus}</span>
                    <span>{seatsLeft} seat{seatsLeft === 1 ? "" : "s"} left</span>
                  </div>
                </div>
                <div className="nl-tripcard-buy">
                  <span className="nl-price">KES {t.price.toLocaleString()}</span>
                  <button className="nl-solidbtn" disabled={seatsLeft === 0} onClick={() => onOpenTrip(t.id)}>
                    {seatsLeft === 0 ? "Sold out" : "Select seats"} <ChevronRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
