function EventCard({ event }) {
  return (
    <div className="bg-white/10 p-6 rounded-xl hover:scale-105 transition">
      <h3 className="text-2xl font-bold mb-2 text-pink-400">
        {event.title}
      </h3>

      <p className="text-sm uppercase tracking-wide mb-2 text-gray-300">
        {event.category}
      </p>

      <p className="text-gray-200">
        {event.description}
      </p>

      <button className="mt-4 px-5 py-2 bg-pink-500 rounded-full hover:bg-pink-600 transition">
        Register
      </button>
    </div>
  );
}

export default EventCard;
