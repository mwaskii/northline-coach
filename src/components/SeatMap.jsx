import React from "react";
import { Bus } from "lucide-react";

export default function SeatMap({ totalSeats, bookedSeats, selected, onToggle, maxSelectable }) {
  const rows = Math.ceil(totalSeats / 4);
  const letters = ["A", "B", "C", "D"];
  return (
    <div className="nl-bus">
      <div className="nl-bus-head">
        <Bus size={18} strokeWidth={2} />
        <span>Driver</span>
      </div>
      <div className="nl-seatgrid">
        {Array.from({ length: rows }).map((_, r) => (
          <div className="nl-seatrow" key={r}>
            {[0, 1].map((pair) => (
              <div className="nl-seatpair" key={pair}>
                {[0, 1].map((c) => {
                  const idx = r * 4 + pair * 2 + c;
                  if (idx >= totalSeats) return <div className="nl-seat nl-seat--empty" key={c} />;
                  const label = `${r + 1}${letters[pair * 2 + c]}`;
                  const isBooked = bookedSeats.includes(label);
                  const isSelected = selected.includes(label);
                  return (
                    <button
                      type="button"
                      key={c}
                      disabled={isBooked}
                      onClick={() => onToggle(label)}
                      className={`nl-seat ${isBooked ? "nl-seat--booked" : ""} ${isSelected ? "nl-seat--selected" : ""}`}
                      title={isBooked ? `${label} — taken` : label}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="nl-legend">
        <span><i className="nl-dot nl-dot--free" /> Available</span>
        <span><i className="nl-dot nl-dot--sel" /> Selected</span>
        <span><i className="nl-dot nl-dot--taken" /> Taken</span>
      </div>
      {maxSelectable ? <p className="nl-hint">Pick up to {maxSelectable} seats.</p> : null}
    </div>
  );
}
