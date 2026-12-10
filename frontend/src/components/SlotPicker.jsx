import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSlotsForDate } from "../api/timeslots";
import { createBooking } from "../api/bookings";
import useAuth from "../hooks/useAuth";
import { to12h, todayNepal } from "../utils/time";

const MAX_SLOTS = 5;

const STATUS_STYLES = {
  available: "bg-white border-orange-300 text-orange-700 hover:bg-orange-50 hover:border-orange-500",
  pending: "bg-yellow-50 border-yellow-300 text-yellow-700 cursor-not-allowed",
  booked: "bg-red-50 border-red-200 text-red-400 cursor-not-allowed line-through",
  expired: "bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed",
};

const LEGEND = [
  { label: "Available", dot: "bg-white border border-orange-400" },
  { label: "Selected", dot: "bg-orange-500" },
  { label: "On hold", dot: "bg-yellow-300" },
  { label: "Booked", dot: "bg-red-300" },
  { label: "Unavailable", dot: "bg-gray-300" },
];

const addDays = (dateStr, n) => {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

const dayChip = (dateStr) => {
  const d = new Date(`${dateStr}T00:00:00Z`);
  return {
    week: d.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
    day: d.getUTCDate(),
    month: d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
  };
};

function SlotPicker({ courtId }) {
  const [date, setDate] = useState(todayNepal());
  const [slots, setSlots] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const today = todayNepal();
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i));

  useEffect(() => {
    setLoading(true);
    setError("");
    setSelected([]);
    getSlotsForDate(courtId, date)
      .then((res) => setSlots(res.data))
      .catch((err) => {
        setSlots([]);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [courtId, date]);

  const toggle = (slot) => {
    if (slot.status !== "available") return;
    setSelected((prev) => {
      if (prev.includes(slot._id)) return prev.filter((id) => id !== slot._id);
      if (prev.length >= MAX_SLOTS) return prev;
      return [...prev, slot._id];
    });
  };

  const handleBook = () => {
    if (!user) return navigate("/login");
    setBooking(true);
    setError("");
    createBooking(courtId, date, selected)
      .then((res) => navigate(`/bookings/${res.data._id}`))
      .catch((err) => {
        setError(err.message);
        setBooking(false);
      });
  };

  const chosen = slots.filter((s) => selected.includes(s._id));
  const total = chosen.reduce((sum, s) => sum + s.price, 0);
  const canBook = !user || user.role === "user";

  return (
    <div className="mt-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {week.map((d) => {
          const c = dayChip(d);
          return (
            <button
              key={d}
              type="button"
              onClick={() => setDate(d)}
              className={`shrink-0 w-16 rounded-xl border py-2 text-center ${
                date === d
                  ? "bg-orange-500 border-orange-500 text-white shadow"
                  : "bg-white text-gray-700 hover:border-orange-400"
              }`}
            >
              <span className="block text-xs">{d === today ? "Today" : c.week}</span>
              <span className="block text-lg font-bold">{c.day}</span>
              <span className="block text-xs">{c.month}</span>
            </button>
          );
        })}
        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => e.target.value && setDate(e.target.value)}
          className="shrink-0 border rounded-xl px-3 py-2 text-sm bg-white"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
        {LEGEND.map((l) => (
          <span key={l.label} className="flex items-center gap-1">
            <span className={`h-3 w-3 rounded-full ${l.dot}`} />
            {l.label}
          </span>
        ))}
      </div>

      {loading && <p className="mt-3 text-gray-500">Loading slots...</p>}
      {error && <p className="mt-3 text-red-600">{error}</p>}
      {!loading && !error && slots.length === 0 && (
        <p className="mt-3 rounded-lg bg-gray-50 p-4 text-center text-gray-500">
          No slots on this day.
        </p>
      )}

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {slots.map((s) => (
          <button
            key={s._id}
            type="button"
            disabled={s.status !== "available"}
            onClick={() => toggle(s)}
            className={`rounded-xl border px-3 py-3 text-sm transition ${STATUS_STYLES[s.status]} ${
              selected.includes(s._id)
                ? "!bg-orange-500 !border-orange-500 !text-white font-bold shadow"
                : ""
            }`}
          >
            {to12h(s.startTime)} - {to12h(s.endTime)}
            <span className="block text-xs font-normal">Rs {s.price}</span>
          </button>
        ))}
      </div>

      {selected.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4">
          <div>
            <p className="font-semibold">
              {selected.length} slot(s) selected
              {selected.length === MAX_SLOTS && (
                <span className="ml-2 text-xs font-normal text-gray-500">(max)</span>
              )}
            </p>
            <p className="text-sm text-gray-600">
              {chosen.map((s) => `${to12h(s.startTime)}`).join(", ")}
            </p>
            <p className="text-lg font-extrabold text-orange-600">Rs {total}</p>
          </div>
          {canBook && (
            <button
              type="button"
              onClick={handleBook}
              disabled={booking}
              className="bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 disabled:opacity-50"
            >
              {booking ? "Booking..." : user ? "Book now" : "Login to book"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default SlotPicker;
