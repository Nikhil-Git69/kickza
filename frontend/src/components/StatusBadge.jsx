const STYLES = {
    pending: "bg-yellow-100 text-yellow-800",
    confirmed: "bg-green-100 text-green-800",
    completed: "bg-blue-100 text-blue-800",
    cancelled: "bg-red-100 text-red-800",
    expired: "bg-gray-100 text-gray-600",
    failed: "bg-red-100 text-red-800",
    refund_pending: "bg-orange-100 text-orange-800",
    refunded: "bg-purple-100 text-purple-800",
};

function StatusBadge({ status }) {
    return (
        <span
            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                STYLES[status] || "bg-gray-100 text-gray-600"
            }`}
        >
            {status.replace("_", " ")}
        </span>
    );
}

export default StatusBadge;
