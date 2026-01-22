import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import events from "./data/events";
import EventCard from "./components/EventCard";

function App() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />

      {/* EVENTS SECTION */}
      <section id="events" className="py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Events 🔥
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
