import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPriceRange } from "../api/futsals";

function FutsalCard({ futsal: f }) {
    const [price, setPrice] = useState(undefined);

    useEffect(() => {
        getPriceRange(f._id)
            .then(setPrice)
            .catch(() => setPrice(null));
    }, [f._id]);

    return (
        <li className="bg-white border border-orange-100 rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
            <div className="h-40 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-6xl font-extrabold text-white/90">
                {f.name[0]?.toUpperCase()}
            </div>

            <div className="p-5 flex flex-col flex-1">
                <h2 className="font-bold text-lg text-gray-900">{f.name}</h2>
                <p className="mt-1 text-sm text-gray-500">
                    {f.address}, {f.city}
                </p>

                <div className="mt-auto pt-4 border-t border-dashed border-orange-100 flex items-center justify-between gap-3">
                    <p className="font-bold text-orange-600">
                        {price === undefined ? (
                            <span className="inline-block h-5 w-24 rounded bg-orange-100 animate-pulse" />
                        ) : price === null ? (
                            <span className="text-sm font-medium text-gray-400">Price not set</span>
                        ) : (
                            <>
                                Rs {price.min}
                                {price.max !== price.min && ` - ${price.max}`}
                                <span className="text-xs font-normal text-gray-400"> / slot</span>
                            </>
                        )}
                    </p>
                    <Link
                        to={`/futsals/${f._id}`}
                        className="bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-orange-600"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </li>
    );
}

export default FutsalCard;
