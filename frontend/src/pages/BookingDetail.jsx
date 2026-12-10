import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBookingById, cancelBooking } from "../api/bookings";
import { initiatePayment } from "../api/payments";
import { submitEsewaForm } from "../utils/esewa";
import { to12h } from "../utils/time";
import useAuth from "../hooks/useAuth";
import StatusBadge from "../components/StatusBadge";
import Loading from "../components/Loading";

function BookingDetail() {
    const { id } = useParams();
    const { user } = useAuth();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        getBookingById(id)
            .then((res) => setBooking(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handlePay = () => {
        setBusy(true);
        setError("");
        initiatePayment(id, "esewa")
            .then((res) => submitEsewaForm(res.esewa.url, res.esewa.payload))
            .catch((err) => {
                setError(err.message);
                setBusy(false);
            });
    };

    const handleCancel = () => {
        if (!window.confirm("Cancel this booking?")) return;
        setBusy(true);
        setError("");
        cancelBooking(id)
            .then(() => getBookingById(id))
            .then((res) => setBooking(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setBusy(false));
    };

    if (loading) return <Loading />;
    if (!booking) return <p className="max-w-5xl mx-auto px-4 py-6 text-red-600">{error || "Booking not found."}</p>;

    const isCustomer = user?.role === "user";
    const canCancel = isCustomer && ["pending", "confirmed"].includes(booking.status);

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <Link
                to={isCustomer ? "/bookings" : "/vendor/bookings"}
                className="text-orange-700 hover:underline"
            >
                &larr; Back to bookings
            </Link>

            <div className="mt-3 bg-white border border-gray-200 rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h1 className="text-3xl font-bold">{booking.futsal?.name}</h1>
                        <p className="text-gray-600">
                            {booking.court?.name} - {booking.futsal?.address}, {booking.futsal?.city}
                        </p>
                    </div>
                    <StatusBadge status={booking.status} />
                </div>

                <p className="mt-3">Date: {booking.date}</p>
                {!isCustomer && booking.user && (
                    <p>
                        Customer: {booking.user.name} ({booking.user.phone})
                    </p>
                )}

                <ul className="mt-3 space-y-2">
                    {booking.slots.map((s) => (
                        <li key={s.slot} className="flex justify-between border rounded-lg p-3">
                            <span>
                                {to12h(s.startTime)} - {to12h(s.endTime)}
                            </span>
                            <span>Rs {s.price}</span>
                        </li>
                    ))}
                </ul>

                <p className="mt-3 text-xl font-semibold">Total: Rs {booking.totalPrice}</p>
                {booking.status === "pending" && booking.expiresAt && (
                    <p className="text-yellow-700">
                        Pay before {new Date(booking.expiresAt).toLocaleTimeString()}
                    </p>
                )}

                {error && <p className="mt-2 text-red-600">{error}</p>}

                <div className="mt-4 flex gap-3">
                    {booking.status === "pending" && isCustomer && (
                        <button
                            onClick={handlePay}
                            disabled={busy}
                            className="bg-orange-600 text-white px-5 py-2 rounded-lg hover:bg-orange-700 disabled:opacity-50"
                        >
                            Pay with eSewa
                        </button>
                    )}
                    {canCancel && (
                        <button
                            onClick={handleCancel}
                            disabled={busy}
                            className="border border-red-600 text-red-600 px-5 py-2 rounded-lg hover:bg-red-50 disabled:opacity-50"
                        >
                            Cancel booking
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default BookingDetail;
