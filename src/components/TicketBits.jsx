import React from "react";

export function Field({ label, children }) {
  return (
    <label className="nl-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function TicketPunch() {
  return (
    <div className="nl-punchrow" aria-hidden="true">
      {Array.from({ length: 22 }).map((_, i) => (
        <span key={i} className="nl-punch" />
      ))}
    </div>
  );
}

export function Barcode({ seed }) {
  const bars = [];
  let s = 0;
  for (let i = 0; i < seed.length; i++) s += seed.charCodeAt(i);
  for (let i = 0; i < 34; i++) {
    const w = ((s * (i + 3)) % 4) + 1;
    bars.push(w);
  }
  return (
    <div className="nl-barcode" aria-hidden="true">
      {bars.map((w, i) => (
        <span key={i} style={{ width: w + "px" }} />
      ))}
    </div>
  );
}
