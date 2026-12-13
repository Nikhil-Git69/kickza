import { useState } from "react";

function Placeholder() {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-gray-100 text-gray-400">
            <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="16" rx="2" />
                <circle cx="9" cy="10" r="1.8" />
                <path d="m21 16-5-5-8 8" />
            </svg>
            <span className="text-xs font-medium">No image available</span>
        </div>
    );
}

function Inner({ src, alt, className }) {
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);
    const showImage = src && !failed;

    return (
        <div className={`relative overflow-hidden bg-gray-100 ${className}`}>
            {(!showImage || !loaded) && <Placeholder />}
            {showImage && (
                <img
                    src={src}
                    alt={alt}
                    onLoad={() => setLoaded(true)}
                    onError={() => setFailed(true)}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                        loaded ? "opacity-100" : "opacity-0"
                    }`}
                />
            )}
        </div>
    );
}

function FutsalImage(props) {
    return <Inner key={props.src} {...props} />;
}

export default FutsalImage;
