import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyFutsals, createFutsal } from "../api/futsals";
import FutsalForm from "../components/FutsalForm";
import Loading from "../components/Loading";
import FutsalImage from "../components/FutsalImage";

const EMPTY = { name: "", description: "", address: "", city: "" };

function VendorDashboard() {
    const [futsals, setFutsals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);

    const load = () =>
        getMyFutsals()
            .then((res) => setFutsals(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));

    useEffect(() => {
        load();
    }, []);

    const handleCreate = (form, files) =>
        createFutsal(form, files).then(() => {
            setShowForm(false);
            return load();
        });

    if (loading) return <Loading />;

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold">My Futsals</h1>
                {!showForm && (
                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
                    >
                        + Add futsal
                    </button>
                )}
            </div>

            {error && <p className="mb-3 text-red-600">{error}</p>}

            {showForm && (
                <div className="mb-6 bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                    <h2 className="text-xl font-semibold mb-3">New futsal</h2>
                    <FutsalForm
                        initial={EMPTY}
                        submitLabel="Create futsal"
                        onSubmit={handleCreate}
                        onCancel={() => setShowForm(false)}
                    />
                </div>
            )}

            {futsals.length === 0 && !showForm && (
                <div className="bg-white border border-dashed border-gray-300 rounded-xl p-10 text-center">
                    <p className="text-gray-600">You have not added any futsal yet.</p>
                </div>
            )}

            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {futsals.map((f) => (
                    <li key={f._id}>
                        <Link
                            to={`/vendor/futsals/${f._id}`}
                            className="block h-full overflow-hidden bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-orange-500"
                        >
                            <FutsalImage src={f.images?.[0]?.url} alt={f.name} className="h-36" />
                            <div className="p-5">
                                <h2 className="font-semibold text-lg text-orange-700">{f.name}</h2>
                                <p className="text-gray-600 text-sm">
                                    {f.address}, {f.city}
                                </p>
                                <p className="mt-3 text-sm text-orange-700">Manage courts and slots &rarr;</p>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default VendorDashboard;
