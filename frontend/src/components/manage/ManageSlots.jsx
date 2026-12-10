import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSlotsByCourt, createTimeSlot, deleteTimeSlot } from "../../api/timeslots";
import { to12h } from "../../utils/time";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

const daysLabel = (days) =>
    days.length === 7 ? "Every day" : [...days].sort().map((d) => DAYS[d]).join(", ");

const inputClass = "mt-1 border border-gray-300 rounded-lg px-3 py-2 w-full";

function ManageSlots({ courts }) {
    const [courtId, setCourtId] = useState(courts[0]?._id || "");
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({ startTime: "", endTime: "", price: "" });
    const [days, setDays] = useState(ALL_DAYS);

    const load = () =>
        getSlotsByCourt(courtId)
            .then((res) => setSlots(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));

    useEffect(() => {
        if (!courtId) return;
        setLoading(true);
        setError("");
        load();
    }, [courtId]);

    if (courts.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-orange-300 bg-white p-8 text-center">
                <p className="text-gray-600">Add a court first, then you can create time slots for it.</p>
                <Link to="?tab=courts" className="mt-3 inline-block rounded-lg bg-orange-500 px-5 py-2 font-semibold text-white hover:bg-orange-600">
                    Go to courts
                </Link>
            </div>
        );
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const toggleDay = (d) => {
        setDays((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (days.length === 0) return setError("Select at least one day.");
        if (form.startTime >= form.endTime) return setError("End time must be after start time.");
        setBusy(true);
        setError("");
        createTimeSlot({ courtId, ...form, price: Number(form.price), days })
            .then(() => {
                setForm({ startTime: "", endTime: "", price: "" });
                return load();
            })
            .catch((err) => setError(err.message))
            .finally(() => setBusy(false));
    };

    const handleDelete = (id) => {
        if (!window.confirm("Delete this time slot?")) return;
        setError("");
        deleteTimeSlot(id)
            .then(load)
            .catch((err) => setError(err.message));
    };

    return (
        <div className="space-y-6">
            <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold">Time slots</h2>
                <p className="mb-3 text-sm text-gray-500">Choose a court to manage its slots.</p>
                <div className="flex flex-wrap gap-2">
                    {courts.map((c) => (
                        <button
                            key={c._id}
                            onClick={() => setCourtId(c._id)}
                            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${
                                courtId === c._id
                                    ? "border-orange-500 bg-orange-500 text-white"
                                    : "bg-white text-gray-700 hover:bg-orange-50"
                            }`}
                        >
                            {c.name}
                        </button>
                    ))}
                </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                <h3 className="font-bold">Add a time slot</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <label className="text-sm">
                        Start time
                        <input type="time" name="startTime" value={form.startTime} onChange={handleChange} className={inputClass} required />
                    </label>
                    <label className="text-sm">
                        End time
                        <input type="time" name="endTime" value={form.endTime} onChange={handleChange} className={inputClass} required />
                    </label>
                    <label className="text-sm">
                        Price (Rs)
                        <input type="number" name="price" min="0" value={form.price} onChange={handleChange} className={inputClass} required />
                    </label>
                </div>
                <p className="mt-4 text-sm">Available on</p>
                <div className="mt-1 flex flex-wrap gap-2">
                    {DAYS.map((name, d) => (
                        <button
                            key={name}
                            type="button"
                            onClick={() => toggleDay(d)}
                            className={`rounded-full border px-3 py-1 text-sm ${
                                days.includes(d)
                                    ? "border-orange-500 bg-orange-500 text-white"
                                    : "bg-white text-gray-600 hover:bg-orange-50"
                            }`}
                        >
                            {name}
                        </button>
                    ))}
                </div>
                {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
                <button type="submit" disabled={busy} className="mt-4 rounded-lg bg-orange-500 px-5 py-2 font-semibold text-white hover:bg-orange-600 disabled:opacity-50">
                    {busy ? "Adding..." : "Add slot"}
                </button>
            </form>

            <div className="rounded-2xl border border-orange-100 bg-white shadow-sm">
                <h3 className="border-b px-5 py-4 font-bold">
                    Existing slots <span className="text-orange-500">({slots.length})</span>
                </h3>
                {loading ? (
                    <p className="p-5 text-gray-500">Loading...</p>
                ) : slots.length === 0 ? (
                    <p className="p-5 text-gray-500">No time slots for this court yet.</p>
                ) : (
                    <table className="w-full text-left text-sm">
                        <thead className="text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-2">Time</th>
                                <th className="px-5 py-2">Price</th>
                                <th className="px-5 py-2">Days</th>
                                <th className="px-5 py-2" />
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {slots.map((s) => (
                                <tr key={s._id}>
                                    <td className="px-5 py-3 font-medium">
                                        {to12h(s.startTime)} - {to12h(s.endTime)}
                                    </td>
                                    <td className="px-5 py-3 text-orange-600">Rs {s.price}</td>
                                    <td className="px-5 py-3 text-gray-600">{daysLabel(s.days)}</td>
                                    <td className="px-5 py-3 text-right">
                                        <button onClick={() => handleDelete(s._id)} className="text-red-600 hover:underline">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default ManageSlots;
