import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth";

const inputClass = "border border-gray-300 rounded-lg px-3 py-2 w-full";
const MIN_AGE = 18;

const yearsAgo = (n) => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - n);
    return d.toISOString().slice(0, 10);
};

function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        password: "",
        role: "user",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [dob, setDob] = useState("");
    const [agreed, setAgreed] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (dob > yearsAgo(MIN_AGE)) {
            return setError(`You must be at least ${MIN_AGE} years old to create an account.`);
        }
        if (!agreed) {
            return setError("Please accept the Terms of Service and Privacy Policy.");
        }
        setLoading(true);
        setError("");
        register(form)
            .then(() => navigate("/login"))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    };

    return (
        <div className="p-6 max-w-sm mx-auto mt-10 bg-white border border-gray-200 rounded-xl shadow-sm">
            <h1 className="text-3xl font-bold mb-1">Create account</h1>
            <p className="text-gray-600 mb-4">Join Kickza in a few seconds.</p>
            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                    Name
                    <input name="name" autoComplete="off" placeholder="Your full name" value={form.name} onChange={handleChange} className={`mt-1 font-normal ${inputClass}`} required />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                    Phone
                    <input name="phone" autoComplete="off" placeholder="98XXXXXXXX" value={form.phone} onChange={handleChange} className={`mt-1 font-normal ${inputClass}`} required />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                    Email
                    <input name="email" type="email" autoComplete="off" placeholder="you@example.com" value={form.email} onChange={handleChange} className={`mt-1 font-normal ${inputClass}`} required />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                    Password
                    <input name="password" type="password" autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={handleChange} className={`mt-1 font-normal ${inputClass}`} required />
                </label>
                <label className="block text-sm font-medium text-gray-700">
                    Date of birth
                    <input type="date" value={dob} min="1900-01-01" max={new Date().toISOString().slice(0, 10)} onChange={(e) => setDob(e.target.value)} className={`mt-1 font-normal ${inputClass}`} required />
                    <span className="block text-xs font-normal text-gray-500">You must be {MIN_AGE} or older to use Kickza.</span>
                </label>
                <label className="block text-sm font-medium text-gray-700">
                    I am a
                    <select name="role" value={form.role} onChange={handleChange} className={`mt-1 font-normal ${inputClass}`}>
                        <option value="user">Player - I want to book futsals</option>
                        <option value="vendor">Owner - I own a futsal</option>
                    </select>
                </label>
                <label className="flex items-start gap-2 text-sm text-gray-700">
                    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 accent-orange-500" required />
                    <span>
                        I agree to the{" "}
                        <span className="text-orange-600 underline">Terms of Service</span> and{" "}
                        <span className="text-orange-600 underline">Privacy Policy</span>.
                    </span>
                </label>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg w-full hover:bg-orange-700 disabled:opacity-50"
                >
                    {loading ? "Creating..." : "Create account"}
                </button>
            </form>
            <p className="mt-4 text-gray-600 text-sm">
                Already have an account?{" "}
                <Link to="/login" className="text-orange-700 hover:underline">
                    Login
                </Link>
            </p>
        </div>
    );
}

export default Register;
