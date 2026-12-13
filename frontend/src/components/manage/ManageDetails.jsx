import { useState } from "react";
import { updateFutsal, deleteFutsal } from "../../api/futsals";
import FutsalForm from "../FutsalForm";

function ManageDetails({ futsal, onChanged, onDeleted }) {
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    const handleUpdate = (form, files, removed) =>
        updateFutsal(futsal._id, form, files, removed).then(() => {
            setSaved(true);
            return onChanged();
        });

    const handleDelete = () => {
        if (!window.confirm("Delete this futsal and all its courts? This cannot be undone.")) return;
        setError("");
        deleteFutsal(futsal._id)
            .then(onDeleted)
            .catch((err) => setError(err.message));
    };

    return (
        <div className="space-y-6">
            <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold">Futsal details</h2>
                <p className="mb-4 text-sm text-gray-500">
                    This is what players see on the listing.
                </p>
                <div onChange={() => setSaved(false)}>
                    <FutsalForm
                        initial={{
                            name: futsal.name,
                            description: futsal.description || "",
                            address: futsal.address,
                            city: futsal.city,
                        }}
                        submitLabel="Save changes"
                        existingImages={futsal.images || []}
                        onSubmit={handleUpdate}
                    />
                </div>
                {saved && <p className="mt-3 text-sm font-medium text-orange-600">Changes saved.</p>}
            </div>

            <div className="rounded-2xl border border-red-200 bg-white p-6">
                <h3 className="font-bold text-red-600">Delete futsal</h3>
                <p className="mt-1 text-sm text-gray-500">
                    Removes this futsal and its courts from the listing.
                </p>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                <button
                    onClick={handleDelete}
                    className="mt-3 rounded-lg border border-red-500 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                    Delete this futsal
                </button>
            </div>
        </div>
    );
}

export default ManageDetails;
