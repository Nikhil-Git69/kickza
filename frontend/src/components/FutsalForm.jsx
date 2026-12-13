import { useState } from "react";
import { CITIES } from "../utils/cities";
import ImagePicker from "./ImagePicker";

const inputClass = "border border-gray-300 rounded-lg px-3 py-2 w-full";

function FutsalForm({ initial, existingImages = [], submitLabel, onSubmit, onCancel, clearOnSuccess }) {
    const [form, setForm] = useState(initial);
    const [files, setFiles] = useState([]);
    const [removed, setRemoved] = useState([]);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        onSubmit(form, files, removed)
            .then(() => {
                setFiles([]);
                setRemoved([]);
                if (clearOnSuccess) setForm(initial);
            })
            .catch((err) => setError(err.message))
            .finally(() => setBusy(false));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <input name="name" placeholder="Futsal name" value={form.name} onChange={handleChange} className={inputClass} required />
            <div className="grid gap-3 sm:grid-cols-2">
                <input name="address" placeholder="Address" value={form.address} onChange={handleChange} className={inputClass} required />
                <select name="city" value={form.city} onChange={handleChange} className={inputClass} required>
                    <option value="">Select city</option>
                    {(CITIES.includes(form.city) || !form.city ? CITIES : [form.city, ...CITIES]).map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>
            <textarea name="description" placeholder="Description (optional)" value={form.description} onChange={handleChange} rows={3} className={inputClass} />
            <ImagePicker
                existing={existingImages}
                files={files}
                removed={removed}
                onFiles={setFiles}
                onRemoved={setRemoved}
            />
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <div className="flex gap-2">
                <button type="submit" disabled={busy} className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 disabled:opacity-50">
                    {busy ? (files.length ? "Uploading..." : "Saving...") : submitLabel}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} className="border px-5 py-2 rounded-lg hover:bg-gray-100">
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default FutsalForm;
