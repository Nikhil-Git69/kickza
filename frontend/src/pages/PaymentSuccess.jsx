import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { verifyPayment } from "../api/payments";

function PaymentSuccess() {
    const [params] = useSearchParams();
    const data = params.get("data");
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(!!data);
    const [error, setError] = useState(data ? "" : "Missing payment data.");

    useEffect(() => {
        if (!data) return;
        verifyPayment(data)
            .then((res) => setBooking(res.data.booking ?? null))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [data]);

    if (loading) return <p className="max-w-5xl mx-auto px-4 py-6">Verifying payment...</p>;

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            {error ? (
                <p className="text-red-600">{error}</p>
            ) : (
                <h1 className="text-3xl font-bold text-orange-700">Payment successful</h1>
            )}
            <Link
                to={booking ? `/bookings/${booking._id}` : "/bookings"}
                className="inline-block mt-4 bg-orange-600 text-white px-4 py-2 rounded"
            >
                View booking
            </Link>
        </div>
    );
}

export default PaymentSuccess;
