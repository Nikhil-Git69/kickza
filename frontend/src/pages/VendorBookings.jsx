import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getVendorBookings } from "../api/bookings";
import { to12h } from "../utils/time";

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

    if (loading) return <p className="max-w-5xl mx-auto px-4 py-6">Loading...</p>;
    if (error) return <p className="max-w-5xl mx-auto px-4 py-6 text-red-600">{error}</p>;
    if (bookings.length === 0) return <p className="max-w-5xl mx-auto px-4 py-6">No bookings yet.</p>;

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Bookings</h1>
            <ul className="space-y-3">
                {bookings.map((b) => (
                    <li key={b._id} className="border rounded p-4">
                        <Link
                            to={`/bookings/${b._id}`}
                            className="font-semibold text-orange-700 hover:underline"
                        >
                            {b.futsal?.name} - {b.court?.name}
                        </Link>
                        <p className="text-gray-600">
                            {b.date}, {to12h(b.slots[0].startTime)} -{" "}
                            {to12h(b.slots[b.slots.length - 1].endTime)}
                        </p>
                        <p>
                            {b.user?.name} ({b.user?.phone})
                        </p>
                        <p className="capitalize">
                            {b.status} - Rs {b.totalPrice}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default VendorBookings;
