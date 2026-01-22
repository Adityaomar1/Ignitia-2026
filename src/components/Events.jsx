import events from "../data/events";
import EventCard from "./EventCard";

function Events() {
  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Events
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}

export default Events;
