import { useEffect, useState } from "react";
import { getFutsals } from "../api/futsals";
import { CITIES } from "../utils/cities";
import FutsalCard from "../components/FutsalCard";
import Loading from "../components/Loading";

function FutsalList() {
    const [futsals, setFutsals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [city, setCity] = useState("");
    const [query, setQuery] = useState("");

    useEffect(() => {
        getFutsals(query)
            .then((res) => setFutsals(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [query]);

    const handleSearch = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setQuery(city.trim());
    };

    return (
        <div className="px-4 pb-12 max-w-5xl mx-auto">
            <form
                onSubmit={handleSearch}
                className="-mt-7 relative bg-white border border-orange-100 rounded-xl shadow-lg p-3 flex gap-2"
            >
                <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="flex-1 px-3 py-2 outline-none bg-white"
                >
                    <option value="">All cities</option>
                    {CITIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
                <button type="submit" className="bg-orange-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-orange-600">
                    Search
                </button>
            </form>

            <p className="mt-8 text-xs font-semibold tracking-widest text-orange-500">BROWSE VENUES</p>
            <h2 className="text-3xl font-extrabold">
                Futsal courts <span className="text-orange-500">near you</span>
            </h2>

            {loading && <Loading />}
            {error && <p className="mt-4 text-red-600">{error}</p>}
            {!loading && !error && futsals.length === 0 && (
                <p className="mt-4 text-gray-600">No futsals found.</p>
            )}

            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {futsals.map((f) => (
                    <FutsalCard key={f._id} futsal={f} />
                ))}
            </ul>
        </div>
    );
}

export default FutsalList;
