import FutsalList from "./FutsalList";

function Home() {
  return (
    <div>
      <section className="max-w-5xl mx-auto px-4 pt-4">
        <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-orange-700 text-white px-8 py-14 pb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Futsal bookings
            <br />
            <span className="text-orange-100">now in your hands</span>
          </h1>
          <p className="mt-4 max-w-md text-orange-50">
            Find a court, pick your slots and pay online. Book your futsal in minutes.
          </p>
        </div>
      </section>

      <FutsalList />
    </div>
  );
}

export default Home;
