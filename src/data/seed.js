export const CITIES = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Malindi", "Naivasha", "Kericho"];
export const BUS_NAMES = ["Northline Sable", "Northline Comet", "Northline Meridian", "Northline Zephyr", "Northline Atlas"];

export const uid = (p = "") => p + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

export function seedTrips() {
  const routes = [
    ["Nairobi", "Mombasa"], ["Mombasa", "Nairobi"],
    ["Nairobi", "Kisumu"], ["Kisumu", "Nairobi"],
    ["Nairobi", "Nakuru"], ["Nakuru", "Eldoret"],
    ["Eldoret", "Nairobi"], ["Nairobi", "Malindi"],
    ["Nairobi", "Naivasha"], ["Kericho", "Nairobi"],
  ];
  const trips = [];
  const today = new Date();
  for (let d = 0; d < 6; d++) {
    const date = new Date(today);
    date.setDate(today.getDate() + d);
    const dateStr = date.toISOString().slice(0, 10);
    routes.forEach(([from, to], i) => {
      const hour = 6 + ((i * 3) % 15);
      const time = `${String(hour).padStart(2, "0")}:${i % 2 === 0 ? "00" : "30"}`;
      trips.push({
        id: uid("trp_"),
        from, to, date: dateStr, time,
        duration: `${3 + (i % 6)}h ${i % 2 === 0 ? "00" : "30"}m`,
        price: 900 + (i % 5) * 250 + (from === "Nairobi" && to === "Mombasa" ? 600 : 0),
        bus: BUS_NAMES[i % BUS_NAMES.length],
        totalSeats: 40,
        bookedSeats: [],
      });
    });
  }
  return trips;
}

export function addMinutesLabel(time, durationLabel) {
  const [h, m] = time.split(":").map(Number);
  const match = durationLabel.match(/(\d+)h\s*(\d+)?/);
  const dh = match ? Number(match[1]) : 0;
  const dm = match && match[2] ? Number(match[2]) : 0;
  let total = h * 60 + m + dh * 60 + dm;
  total = total % (24 * 60);
  const hh = Math.floor(total / 60);
  const mm = total % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}
