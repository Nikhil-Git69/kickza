import { useEffect, useMemo, useState } from "react";

export const MAX_IMAGES = 3;
const MAX_SIZE = 2 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

function ImagePicker({ existing = [], files, removed, onFiles, onRemoved }) {
    const [error, setError] = useState("");
    const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);

    useEffect(() => {
        return () => previews.forEach((p) => URL.revokeObjectURL(p));
    }, [previews]);

    const kept = existing.filter((i) => !removed.includes(i.publicId));
    const total = kept.length + files.length;

    const handlePick = (e) => {
        const picked = Array.from(e.target.files);
        e.target.value = "";
        setError("");

        const bad = picked.find((f) => !ALLOWED.includes(f.type));
        if (bad) return setError("Only JPG, PNG or WebP images are allowed.");
        if (picked.some((f) => f.size > MAX_SIZE)) return setError("Each image must be 2 MB or smaller.");
        if (total + picked.length > MAX_IMAGES) return setError(`You can have at most ${MAX_IMAGES} images.`);

        onFiles([...files, ...picked]);
    };

    return (
        <div>
            <p className="text-sm font-medium text-gray-700">
                Photos <span className="font-normal text-gray-500">({total}/{MAX_IMAGES})</span>
            </p>

            <div className="mt-2 flex flex-wrap gap-3">
                {kept.map((img) => (
                    <div key={img.publicId} className="relative h-24 w-32 overflow-hidden rounded-lg border">
                        <img src={img.url} alt="" className="h-full w-full object-cover" />
                        <button
                            type="button"
                            onClick={() => onRemoved([...removed, img.publicId])}
                            title="Remove image"
                            className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-600"
                        >
                            &times;
                        </button>
                    </div>
                ))}

                {previews.map((src, i) => (
                    <div key={src} className="relative h-24 w-32 overflow-hidden rounded-lg border-2 border-orange-400">
                        <img src={src} alt="" className="h-full w-full object-cover" />
                        <span className="absolute bottom-1 left-1 rounded bg-orange-500 px-1.5 text-[10px] font-semibold text-white">
                            New
                        </span>
                        <button
                            type="button"
                            onClick={() => onFiles(files.filter((_, idx) => idx !== i))}
                            title="Remove image"
                            className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-red-600"
                        >
                            &times;
                        </button>
                    </div>
                ))}

                {total < MAX_IMAGES && (
                    <label className="flex h-24 w-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-orange-300 text-orange-600 hover:bg-orange-50">
                        <span className="text-2xl leading-none">+</span>
                        <span className="text-xs">Add photo</span>
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={handlePick}
                            className="hidden"
                        />
                    </label>
                )}
            </div>

            <p className="mt-1 text-xs text-gray-500">JPG, PNG or WebP, up to 2 MB each.</p>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

export default ImagePicker;
