import { Link } from "react-router-dom";

const PLAYERS = [
  "Browse futsal courts across Kathmandu, Lalitpur, Bhaktapur and Pokhara",
  "See live slot availability and prices before you book",
  "Reserve up to 5 slots at once and pay online with eSewa",
  "Track and manage all your bookings in one place",
];

const OWNERS = [
  "List your futsal and its courts for free",
  "Set your own time slots, days and prices",
  "Get bookings and payments without phone calls",
  "See who booked which court and when",
];

const STEPS = [
  { title: "Find", text: "Search futsals in your city." },
  { title: "Pick", text: "Choose a court, a date and your slots." },
  { title: "Pay", text: "Confirm instantly with eSewa." },
  { title: "Play", text: "Show up and enjoy the game." },
];

function About() {
  return (
    <div>
      <section className="max-w-5xl mx-auto px-4 pt-4">
        <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-orange-700 text-white px-8 py-14">
          <p className="text-xs font-semibold tracking-widest text-orange-100">ABOUT US</p>
          <h1 className="mt-2 text-4xl md:text-5xl font-extrabold leading-tight">
            Futsal, made
            <br />
            <span className="text-orange-100">easy to find and book</span>
          </h1>
          <p className="mt-4 max-w-xl text-orange-50">
            We're a futsal listing and booking platform for players and futsal owners.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12">
        <p className="text-xs font-semibold tracking-widest text-orange-500">OUR MISSION</p>
        <h2 className="text-3xl font-extrabold">
          One place for <span className="text-orange-500">everyone who loves the game</span>
        </h2>
        <p className="mt-3 max-w-2xl text-gray-600">
          Finding a free court usually means a lot of calls and messages. Kickza puts every
          futsal, its courts and its open slots in one place, so players can book in minutes
          and owners can fill their courts without the hassle.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-orange-600">For players</h3>
            <ul className="mt-3 space-y-2 text-gray-700">
              {PLAYERS.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-orange-500">&#10003;</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-orange-100 rounded-2xl shadow-sm p-6">
            <h3 className="text-xl font-bold text-orange-600">For futsal owners</h3>
            <ul className="mt-3 space-y-2 text-gray-700">
              {OWNERS.map((o) => (
                <li key={o} className="flex gap-2">
                  <span className="text-orange-500">&#10003;</span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-orange-50">
        <div className="max-w-5xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-extrabold">
            How it <span className="text-orange-500">works</span>
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="bg-white rounded-2xl shadow-sm p-5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white font-bold">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-extrabold">Ready to play?</h2>
        <div className="mt-4 flex justify-center gap-3">
          <Link to="/" className="bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600">
            Browse arenas
          </Link>
          <Link to="/register" className="border border-orange-500 text-orange-600 font-semibold px-6 py-3 rounded-lg hover:bg-orange-50">
            Create account
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;
