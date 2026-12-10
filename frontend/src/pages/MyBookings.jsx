import { useEffect, useState } from "react";
import { getMyBookings } from "../api/bookings";
import BookingCard from "../components/BookingCard";
import Loading from "../components/Loading";

const TABS = ["", "pending", "confirmed", "completed", "cancelled", "expired"];

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [status, setStatus] = useState("");

    useEffect(() => {
        getMyBookings(status)
            .then((res) => setBookings(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [status]);

    const handleTab = (tab) => {
        setLoading(true);
        setError("");
        setStatus(tab);
    };

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">My Bookings</h1>

            <div className="flex flex-wrap gap-2 mb-4">
                {TABS.map((t) => (
                    <button
                        key={t}
                        onClick={() => handleTab(t)}
                        className={`px-4 py-1 rounded-full text-sm capitalize border ${
                            status === t
                                ? "bg-orange-600 text-white border-orange-600"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                        {t || "all"}
                    </button>
                ))}
            </div>

            {loading && <Loading />}
            {error && <p className="text-red-600">{error}</p>}
            {!loading && !error && bookings.length === 0 && (
                <p className="text-gray-600">No bookings found.</p>
            )}
            <ul className="space-y-3">
                {bookings.map((b) => (
                    <BookingCard key={b._id} booking={b} />
                ))}
            </ul>
        </div>
    );
}

export default MyBookings;
