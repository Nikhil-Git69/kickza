import { useState } from "react";
import { createCourt, updateCourt, deleteCourt } from "../../api/futsals";

const inputClass = "border border-gray-300 rounded-lg px-3 py-2 w-full";

function CourtRow({ court, onChanged }) {
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({ name: court.name, description: court.description || "" });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const handleSave = (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        updateCourt(court._id, form)
            .then(() => {
                setEditing(false);
                return onChanged();
            })
            .catch((err) => setError(err.message))
            .finally(() => setBusy(false));
    };

    const handleDelete = () => {
        if (!window.confirm(`Delete ${court.name}? Its time slots will go too.`)) return;
        setError("");
        deleteCourt(court._id)
            .then(onChanged)
            .catch((err) => setError(err.message));
    };

    return (
        <li className="px-5 py-4">
            {editing ? (
                <form onSubmit={handleSave} className="grid gap-3 sm:grid-cols-[1fr_2fr_auto]">
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} required />
                    <input value={form.description} placeholder="Description (optional)" onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} />
                    <div className="flex gap-2">
                        <button type="submit" disabled={busy} className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-50">
                            Save
                        </button>
                        <button type="button" onClick={() => setEditing(false)} className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-100">
                            Cancel
                        </button>
                    </div>
                </form>
            ) : (
                <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <p className="font-semibold">{court.name}</p>
                        <p className="truncate text-sm text-gray-500">{court.description || "No description"}</p>
                    </div>
                    <div className="flex shrink-0 gap-2 text-sm">
                        <button onClick={() => setEditing(true)} className="rounded-lg border border-orange-300 px-3 py-1 text-orange-600 hover:bg-orange-50">
                            Edit
                        </button>
                        <button onClick={handleDelete} className="rounded-lg border border-red-300 px-3 py-1 text-red-600 hover:bg-red-50">
                            Delete
                        </button>
                    </div>
                </div>
            )}
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </li>
    );
}

function ManageCourts({ futsalId, courts, onChanged }) {
    const [court, setCourt] = useState({ name: "", description: "" });
    const [adding, setAdding] = useState(false);
    const [error, setError] = useState("");

    const handleAdd = (e) => {
        e.preventDefault();
        setAdding(true);
        setError("");
        createCourt({ ...court, futsalId })
            .then(() => {
                setCourt({ name: "", description: "" });
                return onChanged();
            })
            .catch((err) => setError(err.message))
            .finally(() => setAdding(false));
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handleAdd} className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold">Add a court</h2>
                <p className="mb-4 text-sm text-gray-500">Courts are what players book. Add time slots to each one next.</p>
                <div className="grid gap-3 sm:grid-cols-[1fr_2fr_auto]">
                    <input placeholder="Court name (e.g. Court A)" value={court.name} onChange={(e) => setCourt({ ...court, name: e.target.value })} className={inputClass} required />
                    <input placeholder="Description (optional)" value={court.description} onChange={(e) => setCourt({ ...court, description: e.target.value })} className={inputClass} />
                    <button type="submit" disabled={adding} className="rounded-lg bg-orange-500 px-5 py-2 font-semibold text-white hover:bg-orange-600 disabled:opacity-50">
                        {adding ? "Adding..." : "Add court"}
                    </button>
                </div>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            </form>

            <div className="rounded-2xl border border-orange-100 bg-white shadow-sm">
                <h2 className="border-b px-5 py-4 text-xl font-bold">
                    Your courts <span className="text-orange-500">({courts.length})</span>
                </h2>
                {courts.length === 0 ? (
                    <p className="p-5 text-gray-500">No courts yet.</p>
                ) : (
                    <ul className="divide-y">
                        {courts.map((c) => (
                            <CourtRow key={c._id} court={c} onChanged={onChanged} />
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default ManageCourts;
