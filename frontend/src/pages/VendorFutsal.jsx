import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getFutsalById, getCourtsByFutsal } from "../api/futsals";
import ManageDetails from "../components/manage/ManageDetails";
import ManageCourts from "../components/manage/ManageCourts";
import ManageSlots from "../components/manage/ManageSlots";
import Loading from "../components/Loading";

const TABS = [
    { key: "details", label: "Futsal details" },
    { key: "courts", label: "Courts" },
    { key: "slots", label: "Time slots" },
];

function VendorFutsal() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [params, setParams] = useSearchParams();
    const tab = TABS.some((t) => t.key === params.get("tab")) ? params.get("tab") : "details";
    const [futsal, setFutsal] = useState(null);
    const [courts, setCourts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const load = () =>
        Promise.all([getFutsalById(id), getCourtsByFutsal(id)])
            .then(([FutsalRes, CourtsRes]) => {
                setFutsal(FutsalRes.data);
                setCourts(CourtsRes.data);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));

    useEffect(() => {
        load();
    }, [id]);

    if (loading) return <Loading />;
    if (!futsal) return <p className="max-w-5xl mx-auto px-4 py-6 text-red-600">{error || "Futsal not found."}</p>;

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <div className="rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 p-6 text-white shadow-sm">
                <nav className="flex items-center gap-2 text-sm text-orange-100">
                    <Link to="/vendor" className="hover:text-white hover:underline">
                        My Futsals
                    </Link>
                    <span aria-hidden>&rsaquo;</span>
                    <span className="font-medium text-white">{futsal.name}</span>
                </nav>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h1 className="text-3xl font-extrabold">{futsal.name}</h1>
                        <p className="mt-1 text-orange-50">
                            {futsal.address}, {futsal.city}
                        </p>
                    </div>
                    <Link
                        to={`/futsals/${id}`}
                        className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-orange-600 hover:bg-orange-50"
                    >
                        View public page
                    </Link>
                </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[210px_1fr]">
                <nav className="flex gap-2 overflow-x-auto md:flex-col md:self-start rounded-2xl border border-orange-100 bg-white p-2 shadow-sm">
                    {TABS.map((t) => (
                        <button
                            key={t.key}
                            onClick={() => setParams({ tab: t.key })}
                            className={`shrink-0 rounded-xl px-4 py-2.5 text-left text-sm font-medium ${
                                tab === t.key
                                    ? "bg-orange-500 text-white"
                                    : "text-gray-700 hover:bg-orange-50"
                            }`}
                        >
                            {t.label}
                            {t.key === "courts" && (
                                <span className={`ml-2 text-xs ${tab === t.key ? "text-orange-100" : "text-gray-400"}`}>
                                    {courts.length}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="min-w-0">
                    {tab === "details" && (
                        <ManageDetails futsal={futsal} onChanged={load} onDeleted={() => navigate("/vendor")} />
                    )}
                    {tab === "courts" && (
                        <ManageCourts futsalId={id} courts={courts} onChanged={load} />
                    )}
                    {tab === "slots" && <ManageSlots courts={courts} />}
                </div>
            </div>
        </div>
    );
}

export default VendorFutsal;
