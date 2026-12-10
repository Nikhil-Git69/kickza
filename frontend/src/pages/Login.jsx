import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/auth";
import useAuth from "../hooks/useAuth";

function Login() {
    const { setUser } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        login({ email, password })
            .then((res) => {
                setUser(res.data);
                navigate(res.data.role === "vendor" ? "/vendor" : "/");
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    return (
        <div className="p-6 max-w-sm mx-auto mt-10 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h1 className="text-3xl font-bold mb-1">Welcome back</h1>
            <p className="text-gray-600 mb-4">Login to manage your bookings.</p>
            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                    Email
                    <input
                        type="email"
                        name="login-email"
                        autoComplete="off"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 border border-gray-300 rounded-lg px-3 py-2 w-full font-normal"
                        required
                    />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                    Password
                    <input
                        type="password"
                        name="login-password"
                        autoComplete="new-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 border border-gray-300 rounded-lg px-3 py-2 w-full font-normal"
                        required
                    />
                </label>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg w-full hover:bg-orange-700 disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
            <p className="mt-4 text-gray-600 text-sm">
                No account?{" "}
                <Link to="/register" className="text-orange-700 hover:underline">
                    Sign up
                </Link>
            </p>
        </div>
    );
}

export default Login;
