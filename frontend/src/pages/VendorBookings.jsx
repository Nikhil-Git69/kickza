import { useEffect, useState } from "react";
import { getVendorBookings } from "../api/bookings";
import BookingCard from "../components/BookingCard";
import Loading from "../components/Loading";

function VendorBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getVendorBookings()
            .then((res) => setBookings(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loading />;
    if (error) return <p className="max-w-5xl mx-auto px-4 py-6 text-red-600">{error}</p>;

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Bookings</h1>
            {bookings.length === 0 ? (
                <p className="text-gray-600">No bookings yet.</p>
            ) : (
                <ul className="space-y-3">
                    {bookings.map((b) => (
                        <BookingCard key={b._id} booking={b} showUser />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default VendorBookings;
