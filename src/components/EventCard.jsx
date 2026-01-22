function EventCard({ event }) {
  return (
    <div className="bg-white/10 rounded-xl overflow-hidden">
      <img
        src={event.image}
        alt={event.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold text-pink-400">
          {event.title}
        </h3>
        <p className="text-gray-300 mt-2">
          {event.description}
        </p>
      </div>
    </div>
  );
}

export default EventCard;
