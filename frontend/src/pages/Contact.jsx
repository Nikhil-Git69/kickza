import { useState } from "react";

const EMAIL = "support@kickza.com";
const PHONE = "+977 98XXXXXXXX";

const TOPICS = ["General question", "Booking or payment issue", "List my futsal", "Feedback"];

const inputClass = "border border-gray-300 rounded-lg px-3 py-2 w-full";

function Contact() {
    const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0], message: "" });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = `[Kickza] ${form.topic}`;
        const body = `Hi Kickza team,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.email}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="px-4 py-6 max-w-5xl mx-auto">
            <p className="text-xs font-semibold tracking-widest text-orange-500">CONTACT US</p>
            <h1 className="text-3xl font-extrabold">
                We'd love to <span className="text-orange-500">hear from you</span>
            </h1>
            <p className="mt-2 text-gray-600">
                Questions, feedback or want to list your futsal? Send us a message.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
                <div className="space-y-4">
                    <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-5">
                        <p className="text-sm text-gray-500">Email</p>
                        <a href={`mailto:${EMAIL}`} className="font-semibold text-orange-600 hover:underline">
                            {EMAIL}
                        </a>
                    </div>
                    <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-5">
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="font-semibold">{PHONE}</p>
                    </div>
                    <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-5">
                        <p className="text-sm text-gray-500">Office hours</p>
                        <p className="font-semibold">Sun - Fri, 9 AM - 6 PM</p>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="md:col-span-2 bg-white border border-orange-100 rounded-2xl shadow-sm p-6 space-y-3"
                >
                    <div className="grid gap-3 sm:grid-cols-2">
                        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} className={inputClass} required />
                        <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} className={inputClass} required />
                    </div>
                    <select name="topic" value={form.topic} onChange={handleChange} className={inputClass}>
                        {TOPICS.map((t) => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                    <textarea name="message" placeholder="Your message" value={form.message} onChange={handleChange} rows={6} className={inputClass} required />
                    <button type="submit" className="bg-orange-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-orange-600">
                        Send email
                    </button>
                    <p className="text-xs text-gray-500">
                        This opens your email app with the message filled in.
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Contact;
