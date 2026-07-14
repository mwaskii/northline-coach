import React from "react";
import { Bus, LayoutDashboard, Plus, Ticket, Trash2, Users } from "lucide-react";
import { Field } from "../components/TicketBits.jsx";
import { CITIES, BUS_NAMES } from "../data/seed.js";

export default function AdminPage({
  adminTab, setAdminTab,
  trips, bookings, allUsers,
  revenue, seatsSold,
  newTrip, setNewTrip, onCreateTrip, onDeleteTrip,
}) {
  return (
    <section className="nl-admin-view">
      <div className="nl-admin-tabs">
        <button className={adminTab === "overview" ? "is-active" : ""} onClick={() => setAdminTab("overview")}><LayoutDashboard size={14} /> Overview</button>
        <button className={adminTab === "trips" ? "is-active" : ""} onClick={() => setAdminTab("trips")}><Bus size={14} /> Trips</button>
        <button className={adminTab === "bookings" ? "is-active" : ""} onClick={() => setAdminTab("bookings")}><Ticket size={14} /> Bookings</button>
        <button className={adminTab === "users" ? "is-active" : ""} onClick={() => setAdminTab("users")}><Users size={14} /> Users</button>
      </div>

      {adminTab === "overview" && (
        <div className="nl-statgrid">
          <div className="nl-statcard"><span>Total revenue</span><strong>KES {revenue.toLocaleString()}</strong></div>
          <div className="nl-statcard"><span>Confirmed bookings</span><strong>{bookings.filter((b) => b.status === "confirmed").length}</strong></div>
          <div className="nl-statcard"><span>Seats sold</span><strong>{seatsSold}</strong></div>
          <div className="nl-statcard"><span>Scheduled trips</span><strong>{trips.length}</strong></div>
          <div className="nl-statcard"><span>Registered users</span><strong>{allUsers.filter((u) => u.role !== "admin").length}</strong></div>
        </div>
      )}

      {adminTab === "trips" && (
        <div className="nl-admin-trips">
          <form className="nl-newtrip" onSubmit={onCreateTrip}>
            <h3><Plus size={15} /> Add a trip</h3>
            <div className="nl-fieldrow">
              <Field label="From">
                <select value={newTrip.from} onChange={(e) => setNewTrip((t) => ({ ...t, from: e.target.value }))}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label="To">
                <select value={newTrip.to} onChange={(e) => setNewTrip((t) => ({ ...t, to: e.target.value }))}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>
            <div className="nl-fieldrow">
              <Field label="Date"><input type="date" value={newTrip.date} onChange={(e) => setNewTrip((t) => ({ ...t, date: e.target.value }))} /></Field>
              <Field label="Time"><input type="time" value={newTrip.time} onChange={(e) => setNewTrip((t) => ({ ...t, time: e.target.value }))} /></Field>
            </div>
            <div className="nl-fieldrow">
              <Field label="Price (KES)"><input type="number" min="0" value={newTrip.price} onChange={(e) => setNewTrip((t) => ({ ...t, price: e.target.value }))} /></Field>
              <Field label="Seats"><input type="number" min="4" max="60" value={newTrip.totalSeats} onChange={(e) => setNewTrip((t) => ({ ...t, totalSeats: e.target.value }))} /></Field>
            </div>
            <Field label="Coach">
              <select value={newTrip.bus} onChange={(e) => setNewTrip((t) => ({ ...t, bus: e.target.value }))}>
                {BUS_NAMES.map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
            <button className="nl-solidbtn nl-solidbtn--wide" type="submit">Add to schedule</button>
          </form>

          <div className="nl-admintable-wrap">
            <table className="nl-admintable">
              <thead><tr><th>Route</th><th>Date</th><th>Time</th><th>Price</th><th>Seats</th><th /></tr></thead>
              <tbody>
                {trips.map((t) => (
                  <tr key={t.id}>
                    <td>{t.from} → {t.to}</td>
                    <td>{t.date}</td>
                    <td>{t.time}</td>
                    <td>KES {t.price.toLocaleString()}</td>
                    <td>{t.totalSeats - t.bookedSeats.length}/{t.totalSeats} free</td>
                    <td><button className="nl-icontbtn" onClick={() => onDeleteTrip(t.id)}><Trash2 size={14} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {adminTab === "bookings" && (
        <div className="nl-admintable-wrap">
          <table className="nl-admintable">
            <thead><tr><th>Code</th><th>Passenger</th><th>Route</th><th>Date</th><th>Seats</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {bookings.slice().sort((a, b) => b.createdAt - a.createdAt).map((b) => (
                <tr key={b.id}>
                  <td className="nl-mono">{b.id}</td>
                  <td>{b.passengerName}</td>
                  <td>{b.from} → {b.to}</td>
                  <td>{b.date} {b.time}</td>
                  <td>{b.seats.join(", ")}</td>
                  <td>KES {b.total.toLocaleString()}</td>
                  <td><span className={`nl-pill ${b.status === "cancelled" ? "nl-pill--muted" : "nl-pill--ok"}`}>{b.status}</span></td>
                </tr>
              ))}
              {bookings.length === 0 && <tr><td colSpan="7" className="nl-empty-sub">No bookings yet.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {adminTab === "users" && (
        <div className="nl-admintable-wrap">
          <table className="nl-admintable">
            <thead><tr><th>Name</th><th>Username</th><th>Role</th><th>Bookings</th></tr></thead>
            <tbody>
              {allUsers.map((u) => (
                <tr key={u.username}>
                  <td>{u.name}</td>
                  <td className="nl-mono">{u.username}</td>
                  <td><span className={`nl-pill ${u.role === "admin" ? "nl-pill--ok" : "nl-pill--muted"}`}>{u.role}</span></td>
                  <td>{bookings.filter((b) => b.username === u.username).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
