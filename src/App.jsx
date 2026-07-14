import React, { useState, useEffect, useCallback } from "react";
import { AlertCircle, Bus, Check, LogOut, User } from "lucide-react";

import * as store from "./lib/storage.js";
import { uid, seedTrips, CITIES, BUS_NAMES } from "./data/seed.js";

import AuthPage from "./pages/AuthPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import TripPage from "./pages/TripPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import ConfirmationPage from "./pages/ConfirmationPage.jsx";
import MyBookingsPage from "./pages/MyBookingsPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

export default function App() {
  const [booting, setBooting] = useState(true);
  const [user, setUser] = useState(null);
  const [view, setView] = useState("search");
  const [trips, setTrips] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [toast, setToast] = useState(null);

  const [search, setSearch] = useState({ from: "Nairobi", to: "Mombasa", date: new Date().toISOString().slice(0, 10) });
  const [selectedTripId, setSelectedTripId] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [lastBooking, setLastBooking] = useState(null);

  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ username: "", password: "", name: "" });
  const [authError, setAuthError] = useState("");
  const [payForm, setPayForm] = useState({ name: "", number: "", exp: "", cvv: "" });
  const [payError, setPayError] = useState("");
  const [paying, setPaying] = useState(false);

  const [adminTab, setAdminTab] = useState("overview");
  const [newTrip, setNewTrip] = useState({ from: "Nairobi", to: "Mombasa", date: new Date().toISOString().slice(0, 10), time: "08:00", price: 1200, bus: BUS_NAMES[0], totalSeats: 40 });

  const showToast = useCallback((msg, kind = "ok") => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 2600);
  }, []);

  const loadTrips = useCallback(async () => {
    const { keys } = await store.list("trip:");
    const vals = await Promise.all(keys.map((k) => store.get(k)));
    const parsed = vals.filter(Boolean).map((v) => JSON.parse(v));
    parsed.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    setTrips(parsed);
  }, []);

  const loadBookings = useCallback(async () => {
    const { keys } = await store.list("booking:");
    const vals = await Promise.all(keys.map((k) => store.get(k)));
    setBookings(vals.filter(Boolean).map((v) => JSON.parse(v)));
  }, []);

  const loadUsers = useCallback(async () => {
    const { keys } = await store.list("user:");
    const vals = await Promise.all(keys.map((k) => store.get(k)));
    setAllUsers(vals.filter(Boolean).map((v) => JSON.parse(v)));
  }, []);

  useEffect(() => {
    (async () => {
      const seeded = await store.get("seed_v1");
      if (!seeded) {
        const trips = seedTrips();
        await Promise.all(trips.map((t) => store.set("trip:" + t.id, JSON.stringify(t))));
        await store.set(
          "user:admin",
          JSON.stringify({ username: "admin", password: "admin123", name: "Site Admin", role: "admin", createdAt: Date.now() })
        );
        await store.set("seed_v1", "done");
      }
      await loadTrips();
      await loadUsers();
      await loadBookings();
      setBooting(false);
    })();
  }, [loadTrips, loadUsers, loadBookings]);

  async function handleSignup(e) {
    e.preventDefault();
    setAuthError("");
    const { username, password, name } = authForm;
    if (!username.trim() || !password || !name.trim()) return setAuthError("Fill in every field.");
    if (password.length < 4) return setAuthError("Password needs at least 4 characters.");
    const existing = await store.get("user:" + username.trim().toLowerCase());
    if (existing) return setAuthError("That username is taken.");
    const record = { username: username.trim().toLowerCase(), password, name: name.trim(), role: "user", createdAt: Date.now() };
    await store.set("user:" + record.username, JSON.stringify(record));
    await loadUsers();
    setUser(record);
    setAuthForm({ username: "", password: "", name: "" });
    setView("search");
    showToast(`Welcome aboard, ${record.name}.`);
  }

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError("");
    const { username, password } = authForm;
    const record = await store.get("user:" + username.trim().toLowerCase());
    if (!record) return setAuthError("No account with that username.");
    const parsed = JSON.parse(record);
    if (parsed.password !== password) return setAuthError("Wrong password.");
    setUser(parsed);
    setAuthForm({ username: "", password: "", name: "" });
    setView(parsed.role === "admin" ? "admin" : "search");
    showToast(`Signed in as ${parsed.name}.`);
  }

  function handleLogout() {
    setUser(null);
    setView("search");
    setSelectedSeats([]);
    setSelectedTripId(null);
    showToast("Signed out.");
  }

  const results = trips.filter((t) => t.from === search.from && t.to === search.to && t.date === search.date);

  function openTrip(id) {
    setSelectedTripId(id);
    setSelectedSeats([]);
    setView("trip");
  }

  function toggleSeat(label) {
    setSelectedSeats((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : prev.length >= 6 ? prev : [...prev, label]
    );
  }

  function goToCheckout() {
    if (!user) return setView("login");
    if (selectedSeats.length === 0) return showToast("Pick at least one seat first.", "warn");
    setView("checkout");
  }

  async function handlePay(e) {
    e.preventDefault();
    setPayError("");
    const { name, number, exp, cvv } = payForm;
    const digits = number.replace(/\s/g, "");
    if (!name.trim()) return setPayError("Name on card is required.");
    if (!/^\d{13,19}$/.test(digits)) return setPayError("Enter a valid card number.");
    if (!/^\d{2}\/\d{2}$/.test(exp)) return setPayError("Expiry should look like MM/YY.");
    if (!/^\d{3,4}$/.test(cvv)) return setPayError("CVV should be 3–4 digits.");

    setPaying(true);
    const trip = trips.find((t) => t.id === selectedTripId);
    await new Promise((res) => setTimeout(res, 1300));

    const fresh = JSON.parse(await store.get("trip:" + trip.id));
    const clash = selectedSeats.some((s) => fresh.bookedSeats.includes(s));
    if (clash) {
      setPaying(false);
      setPayError("Someone just took one of those seats — go back and pick again.");
      await loadTrips();
      return;
    }
    fresh.bookedSeats = [...fresh.bookedSeats, ...selectedSeats];
    await store.set("trip:" + fresh.id, JSON.stringify(fresh));

    const booking = {
      id: uid("BK"),
      tripId: trip.id,
      username: user.username,
      passengerName: payForm.name,
      from: trip.from,
      to: trip.to,
      date: trip.date,
      time: trip.time,
      bus: trip.bus,
      seats: selectedSeats,
      total: selectedSeats.length * trip.price,
      status: "confirmed",
      cardLast4: digits.slice(-4),
      createdAt: Date.now(),
    };
    await store.set("booking:" + booking.id, JSON.stringify(booking));

    await loadTrips();
    await loadBookings();
    setLastBooking(booking);
    setPaying(false);
    setPayForm({ name: "", number: "", exp: "", cvv: "" });
    setSelectedSeats([]);
    setView("confirmation");
  }

  async function cancelBooking(booking) {
    const rawTrip = await store.get("trip:" + booking.tripId);
    if (rawTrip) {
      const fresh = JSON.parse(rawTrip);
      fresh.bookedSeats = fresh.bookedSeats.filter((s) => !booking.seats.includes(s));
      await store.set("trip:" + fresh.id, JSON.stringify(fresh));
    }
    const updated = { ...booking, status: "cancelled" };
    await store.set("booking:" + booking.id, JSON.stringify(updated));
    await loadTrips();
    await loadBookings();
    showToast("Booking cancelled and seats released.");
  }

  async function createTrip(e) {
    e.preventDefault();
    const t = { id: uid("trp_"), ...newTrip, price: Number(newTrip.price), totalSeats: Number(newTrip.totalSeats), bookedSeats: [] };
    await store.set("trip:" + t.id, JSON.stringify(t));
    await loadTrips();
    showToast("Trip added to the schedule.");
  }

  async function deleteTrip(id) {
    await store.del("trip:" + id);
    await loadTrips();
    showToast("Trip removed.", "warn");
  }

  const myBookings = bookings.filter((b) => user && b.username === user.username).sort((a, b) => b.createdAt - a.createdAt);
  const confirmedBookings = bookings.filter((b) => b.status === "confirmed");
  const revenue = confirmedBookings.reduce((s, b) => s + b.total, 0);
  const seatsSold = confirmedBookings.reduce((s, b) => s + b.seats.length, 0);
  const selectedTrip = trips.find((t) => t.id === selectedTripId);

  if (booting) {
    return (
      <div className="nl-root nl-boot">
        <Bus size={28} />
        <p>Warming up the engine…</p>
      </div>
    );
  }

  return (
    <div className="nl-root">
      <header className="nl-header">
        <button className="nl-brand" onClick={() => setView("search")}>
          <span className="nl-brand-mark"><Bus size={18} strokeWidth={2.4} /></span>
          <span className="nl-brand-text">Northline<em>Coach</em></span>
        </button>
        <nav className="nl-nav">
          <button className={view === "search" ? "is-active" : ""} onClick={() => setView("search")}>Book a trip</button>
          {user && user.role !== "admin" && (
            <button className={view === "mybookings" ? "is-active" : ""} onClick={() => setView("mybookings")}>My tickets</button>
          )}
          {user && user.role === "admin" && (
            <button className={view === "admin" ? "is-active" : ""} onClick={() => setView("admin")}>Admin console</button>
          )}
        </nav>
        <div className="nl-authbox">
          {user ? (
            <>
              <span className="nl-who"><User size={14} /> {user.name}</span>
              <button className="nl-ghostbtn" onClick={handleLogout}><LogOut size={14} /> Sign out</button>
            </>
          ) : (
            <>
              <button className="nl-ghostbtn" onClick={() => { setAuthError(""); setAuthMode("login"); setView("login"); }}>Sign in</button>
              <button className="nl-solidbtn" onClick={() => { setAuthError(""); setAuthMode("signup"); setView("signup"); }}>Create account</button>
            </>
          )}
        </div>
      </header>

      {toast && (
        <div className={`nl-toast ${toast.kind === "warn" ? "nl-toast--warn" : ""}`}>
          {toast.kind === "warn" ? <AlertCircle size={15} /> : <Check size={15} />} {toast.msg}
        </div>
      )}

      <main className="nl-main">
        {view === "search" && <SearchPage search={search} setSearch={setSearch} results={results} onOpenTrip={openTrip} />}

        {view === "trip" && (
          <TripPage
            trip={selectedTrip}
            selectedSeats={selectedSeats}
            onToggleSeat={toggleSeat}
            onBack={() => setView("search")}
            onContinue={goToCheckout}
            isLoggedIn={!!user}
          />
        )}

        {view === "checkout" && (
          <CheckoutPage
            trip={selectedTrip}
            selectedSeats={selectedSeats}
            payForm={payForm}
            setPayForm={setPayForm}
            payError={payError}
            paying={paying}
            onBack={() => setView("trip")}
            onPay={handlePay}
          />
        )}

        {view === "confirmation" && (
          <ConfirmationPage
            booking={lastBooking}
            onViewBookings={() => setView("mybookings")}
            onBookAnother={() => setView("search")}
          />
        )}

        {view === "mybookings" && user && <MyBookingsPage bookings={myBookings} onCancel={cancelBooking} />}

        {(view === "login" || view === "signup") && (
          <AuthPage
            mode={authMode}
            authForm={authForm}
            setAuthForm={setAuthForm}
            authError={authError}
            onLogin={handleLogin}
            onSignup={handleSignup}
            switchTo={(m) => { setAuthError(""); setAuthMode(m); setView(m); }}
          />
        )}

        {view === "admin" && user && user.role === "admin" && (
          <AdminPage
            adminTab={adminTab}
            setAdminTab={setAdminTab}
            trips={trips}
            bookings={bookings}
            allUsers={allUsers}
            revenue={revenue}
            seatsSold={seatsSold}
            newTrip={newTrip}
            setNewTrip={setNewTrip}
            onCreateTrip={createTrip}
            onDeleteTrip={deleteTrip}
          />
        )}
      </main>

      <footer className="nl-footer">Northline Coach — demo booking system. Payments are simulated.</footer>
    </div>
  );
}
