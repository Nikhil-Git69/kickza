import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyPayments } from "../api/payments";
import StatusBadge from "../components/StatusBadge";
import Loading from "../components/Loading";

function MyPayments() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getMyPayments()
            .then((res) => setPayments(res.data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loading />;
    if (error) return <p className="max-w-5xl mx-auto px-4 py-6 text-red-600">{error}</p>;

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Payments</h1>
            {payments.length === 0 && <p className="text-gray-600">No payments yet.</p>}
            <ul className="space-y-3">
                {payments.map((p) => (
                    <li
                        key={p._id}
                        className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 flex flex-wrap items-center justify-between gap-3"
                    >
                        <div>
                            <Link
                                to={`/bookings/${p.booking?._id}`}
                                className="font-semibold text-orange-700 hover:underline"
                            >
                                {p.booking?.futsal?.name} - {p.booking?.court?.name}
                            </Link>
                            <p className="text-gray-600 text-sm capitalize">
                                {p.paymentMethod} - {new Date(p.createdAt).toLocaleString()}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="font-semibold">Rs {p.amount}</p>
                            <StatusBadge status={p.status} />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default MyPayments;
