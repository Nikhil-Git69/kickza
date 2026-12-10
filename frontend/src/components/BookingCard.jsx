import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import { to12h } from "../utils/time";

function BookingCard({ booking: b, showUser }) {
    return (
        <li className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
                <Link
                    to={`/bookings/${b._id}`}
                    className="font-semibold text-orange-700 hover:underline"
                >
                    {b.futsal?.name} - {b.court?.name}
                </Link>
                <p className="text-gray-600 text-sm">
                    {b.date}, {to12h(b.slots[0].startTime)} -{" "}
                    {to12h(b.slots[b.slots.length - 1].endTime)}
                </p>
                {showUser && (
                    <p className="text-sm">
                        {b.user?.name} ({b.user?.phone})
                    </p>
                )}
            </div>
            <div className="text-right">
                <p className="font-semibold">Rs {b.totalPrice}</p>
                <StatusBadge status={b.status} />
            </div>
        </li>
    );
}

export default BookingCard;
