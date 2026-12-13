import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getFutsalById, getCourtsByFutsal, getPriceRange } from "../api/futsals";
import SlotPicker from "../components/SlotPicker";
import Loading from "../components/Loading";
import FutsalImage from "../components/FutsalImage";

function FutsalDetail() {
    const { id } = useParams();
    const [futsal, setFutsal] = useState(null);
    const [courts, setCourts] = useState([]);
    const [price, setPrice] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [active, setActive] = useState(0);

    useEffect(() => {
        setLoading(true);
        Promise.all([getFutsalById(id), getCourtsByFutsal(id)])
        .then(([FutsalRes, CourtsRes]) => {
            setFutsal(FutsalRes.data);
            setCourts(CourtsRes.data);
        })
        .catch((err) => {
            setError(err.message);
        })
        .finally(() => {
            setLoading(false);
        });
        getPriceRange(id)
            .then(setPrice)
            .catch(() => setPrice(null));
    }, [id]);

    if(loading) return <Loading />;
    if(error) return <p className="max-w-5xl mx-auto px-4 py-6 text-red-600">{error}</p>;
    if(!futsal) return <p className="max-w-5xl mx-auto px-4 py-6">Futsal not found.</p>;

    const images = futsal.images || [];
    const location = futsal.address.toLowerCase().includes(futsal.city.toLowerCase())
        ? futsal.address
        : `${futsal.address}, ${futsal.city}`;

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <Link to="/" className="text-orange-600 hover:underline">
                &larr; All futsals
            </Link>

            <div className="mt-3 overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
                <div className="relative">
                    <FutsalImage src={images[active]?.url} alt={futsal.name} className="h-64 md:h-96" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 pb-5 pt-16 text-white">
                        <span className="inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold">
                            {futsal.city}
                        </span>
                        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold">{futsal.name}</h1>
                        <p className="mt-1 text-orange-50">{location}</p>
                    </div>
                </div>
                {images.length > 1 && (
                    <div className="flex gap-2 border-b border-orange-100 p-3">
                        {images.map((img, i) => (
                            <button
                                key={img.url}
                                onClick={() => setActive(i)}
                                className={`overflow-hidden rounded-lg border-2 ${
                                    i === active ? "border-orange-500" : "border-transparent opacity-70 hover:opacity-100"
                                }`}
                            >
                                <FutsalImage src={img.url} alt="" className="h-16 w-24" />
                            </button>
                        ))}
                    </div>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                    <div className="max-w-md">
                        {futsal.description ? (
                            <p className="text-gray-700">{futsal.description}</p>
                        ) : (
                            <p className="text-gray-400">No description provided.</p>
                        )}
                    </div>
                    <div className="flex gap-3 text-center">
                        <div className="rounded-xl bg-orange-50 px-4 py-2">
                            <p className="text-lg font-extrabold text-orange-600">{courts.length}</p>
                            <p className="text-xs text-gray-500">{courts.length === 1 ? "Court" : "Courts"}</p>
                        </div>
                        <div className="rounded-xl bg-orange-50 px-4 py-2">
                            <p className="text-lg font-extrabold text-orange-600">
                                {price ? `Rs ${price.min}${price.max !== price.min ? `-${price.max}` : ""}` : "-"}
                            </p>
                            <p className="text-xs text-gray-500">Per slot</p>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-extrabold mt-8">
                Book a <span className="text-orange-500">court</span>
            </h2>
            {courts.length === 0 ? (
                <p className="mt-2 text-gray-600">No courts available.</p>
            ) : (
                <ul className="mt-3 space-y-5">
                    {courts.map((c) => (
                        <li key={c._id} className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
                            <div>
                                <h3 className="font-bold text-lg leading-tight">{c.name}</h3>
                                {c.description && <p className="text-sm text-gray-500">{c.description}</p>}
                            </div>
                            <SlotPicker courtId={c._id} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
export default FutsalDetail;
