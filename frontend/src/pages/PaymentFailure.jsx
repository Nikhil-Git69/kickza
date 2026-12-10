import { Link } from "react-router-dom";

function PaymentFailure() {
    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-red-600">Payment failed</h1>
            <p className="mt-2 text-gray-600">
                Your payment was not completed. You can retry from your booking before it expires.
            </p>
            <Link
                to="/bookings"
                className="inline-block mt-4 bg-orange-600 text-white px-4 py-2 rounded"
            >
                My bookings
            </Link>
        </div>
    );
}

export default PaymentFailure;
